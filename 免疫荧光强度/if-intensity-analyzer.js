const accessGate = document.getElementById("accessGate");
const gateForm = document.getElementById("gateForm");
const gateAnswer = document.getElementById("gateAnswer");
const gateMessage = document.getElementById("gateMessage");
const fileInput = document.getElementById("fileInput");
const dropZone = document.getElementById("dropZone");
const resultsBody = document.getElementById("resultsBody");
const statusText = document.getElementById("statusText");
const exportCsvButton = document.getElementById("exportCsvButton");
const clearButton = document.getElementById("clearButton");
const fileCount = document.getElementById("fileCount");
const doneCount = document.getElementById("doneCount");
const errorCount = document.getElementById("errorCount");

let results = [];
let sortState = { key: "name", direction: "asc" };

function unlockTool() {
  document.body.classList.remove("locked");
  accessGate?.classList.add("hidden");
  try {
    sessionStorage.setItem("ifIntensityGatePassed", "true");
  } catch {
    // Storage may be unavailable; unlocking still works for this page load.
  }
}

function setupAccessGate() {
  if (!accessGate || !gateForm || !gateAnswer) return;
  try {
    if (sessionStorage.getItem("ifIntensityGatePassed") === "true") {
      unlockTool();
      return;
    }
  } catch {
    // Ignore storage errors.
  }
  gateAnswer.focus();
  gateForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (gateAnswer.value.trim() === "儿外") {
      unlockTool();
      return;
    }
    if (gateMessage) gateMessage.textContent = "答案不对，请重新回答。";
    gateAnswer.select();
  });
}

const numberFormatter = new Intl.NumberFormat("zh-CN", {
  maximumFractionDigits: 4,
});

const integerFormatter = new Intl.NumberFormat("zh-CN", {
  maximumFractionDigits: 0,
});

function isTiffFile(file) {
  return /\.(tif|tiff)$/i.test(file.name);
}

function formatNumber(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "";
  return numberFormatter.format(value);
}

function formatInteger(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "";
  return integerFormatter.format(value);
}

function inferDataType(values) {
  if (!values?.constructor?.name) return "未知";
  return values.constructor.name;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function medianOfNumericArray(values) {
  const sorted = Array.from(values).sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return (sorted[middle - 1] + sorted[middle]) / 2;
  }
  return sorted[middle];
}

function calculateStats(values) {
  if (!values || values.length === 0) {
    throw new Error("没有读取到像素数据");
  }

  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;
  let sum = 0;
  let sumSquares = 0;

  for (const value of values) {
    const numericValue = Number(value);
    if (numericValue < min) min = numericValue;
    if (numericValue > max) max = numericValue;
    sum += numericValue;
    sumSquares += numericValue * numericValue;
  }

  const mean = sum / values.length;
  const variance = Math.max(sumSquares / values.length - mean * mean, 0);

  return {
    pixels: values.length,
    mean,
    sum,
    min,
    max,
    std: Math.sqrt(variance),
    median: medianOfNumericArray(values),
  };
}

function isLittleEndianTiff(buffer) {
  const header = new Uint8Array(buffer, 0, 2);
  if (header[0] === 0x49 && header[1] === 0x49) return true;
  if (header[0] === 0x4d && header[1] === 0x4d) return false;
  return true;
}

function normalizeSingleChannelValues(rawValues, expectedPixels, bitsPerSample, buffer) {
  const bitDepth = Number(String(bitsPerSample).split("/")[0] || 8);

  if (rawValues.length === expectedPixels) {
    return rawValues;
  }

  if (bitDepth === 16 && rawValues.length === expectedPixels * 2) {
    const bytes = rawValues instanceof Uint8Array ? rawValues : new Uint8Array(rawValues);
    const dataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const values = new Uint16Array(expectedPixels);
    const littleEndian = isLittleEndianTiff(buffer);
    for (let index = 0; index < expectedPixels; index += 1) {
      values[index] = dataView.getUint16(index * 2, littleEndian);
    }
    return values;
  }

  if (bitDepth === 32 && rawValues.length === expectedPixels * 4) {
    const bytes = rawValues instanceof Uint8Array ? rawValues : new Uint8Array(rawValues);
    const dataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const values = new Float32Array(expectedPixels);
    const littleEndian = isLittleEndianTiff(buffer);
    for (let index = 0; index < expectedPixels; index += 1) {
      values[index] = dataView.getFloat32(index * 4, littleEndian);
    }
    return values;
  }

  throw new Error(`像素数量与单通道图像不匹配：读取到 ${rawValues.length} 个值，期望 ${expectedPixels} 个像素`);
}

function selectStrongestRgbChannel(rawValues, expectedPixels, samplesPerPixel) {
  const channelNames = ["红色通道", "绿色通道", "蓝色通道", "透明度通道"];
  const channelSums = new Array(samplesPerPixel).fill(0);

  for (let pixelIndex = 0; pixelIndex < expectedPixels; pixelIndex += 1) {
    const offset = pixelIndex * samplesPerPixel;
    for (let channelIndex = 0; channelIndex < samplesPerPixel; channelIndex += 1) {
      channelSums[channelIndex] += Number(rawValues[offset + channelIndex]);
    }
  }

  const colorChannelCount = Math.min(samplesPerPixel, 3);
  let selectedChannel = 0;
  for (let channelIndex = 1; channelIndex < colorChannelCount; channelIndex += 1) {
    if (channelSums[channelIndex] > channelSums[selectedChannel]) {
      selectedChannel = channelIndex;
    }
  }

  const values = new rawValues.constructor(expectedPixels);
  for (let pixelIndex = 0; pixelIndex < expectedPixels; pixelIndex += 1) {
    values[pixelIndex] = rawValues[pixelIndex * samplesPerPixel + selectedChannel];
  }

  return {
    values,
    channelLabel: channelNames[selectedChannel] || `第 ${selectedChannel + 1} 通道`,
  };
}

async function decodeTiff(file, buffer) {
  if (!window.UTIF) {
    throw new Error("TIF 解析库未加载，请确认 vendor/UTIF.min.js 与网页在同一文件夹内");
  }

  let ifds;
  try {
    ifds = UTIF.decode(buffer);
  } catch (error) {
    throw new Error(`TIF 解码失败：${error.message}`);
  }

  if (!ifds.length) {
    throw new Error("无法识别 TIF 图像页");
  }

  const firstPage = ifds[0];
  UTIF.decodeImage(buffer, firstPage);

  const width = firstPage.width || firstPage.t256?.[0];
  const height = firstPage.height || firstPage.t257?.[0];
  const bitsPerSample = Array.isArray(firstPage.t258) ? firstPage.t258.join("/") : firstPage.t258 || "";
  const samplesPerPixel = firstPage.t277?.[0] || 1;

  if (!width || !height) {
    throw new Error("无法读取图像宽高");
  }

  const rawValues = firstPage.data;
  if (!rawValues || !rawValues.length) {
    throw new Error("没有读取到像素数据");
  }

  const expectedPixels = width * height;
  let values;
  let channelLabel = "单通道";

  if (samplesPerPixel === 1) {
    values = normalizeSingleChannelValues(rawValues, expectedPixels, bitsPerSample, buffer);
  } else if (
    (samplesPerPixel === 3 || samplesPerPixel === 4) &&
    rawValues.length === expectedPixels * samplesPerPixel
  ) {
    const selected = selectStrongestRgbChannel(rawValues, expectedPixels, samplesPerPixel);
    values = selected.values;
    channelLabel = `RGB 自动选择：${selected.channelLabel}`;
  } else {
    throw new Error(`检测到 ${samplesPerPixel} 个采样通道；暂不支持这种 TIF 排列方式`);
  }

  const stats = calculateStats(values);

  return {
    name: file.name,
    width,
    height,
    dtype: bitsPerSample
      ? `${inferDataType(values)} (${bitsPerSample}-bit，${channelLabel})`
      : `${inferDataType(values)}（${channelLabel}）`,
    pages: ifds.length,
    status: "完成",
    error: "",
    ...stats,
  };
}

async function processFile(file) {
  if (!isTiffFile(file)) {
    return {
      name: file.name,
      width: null,
      height: null,
      pixels: null,
      dtype: "",
      pages: null,
      mean: null,
      sum: null,
      min: null,
      max: null,
      std: null,
      median: null,
      status: "失败",
      error: "不是 .tif/.tiff 文件",
    };
  }

  try {
    const buffer = await file.arrayBuffer();
    return await decodeTiff(file, buffer);
  } catch (error) {
    return {
      name: file.name,
      width: null,
      height: null,
      pixels: null,
      dtype: "",
      pages: null,
      mean: null,
      sum: null,
      min: null,
      max: null,
      std: null,
      median: null,
      status: "失败",
      error: error.message,
    };
  }
}

function sortResults(rows) {
  const { key, direction } = sortState;
  const multiplier = direction === "asc" ? 1 : -1;

  return [...rows].sort((a, b) => {
    const first = a[key];
    const second = b[key];

    if (typeof first === "number" && typeof second === "number") {
      return (first - second) * multiplier;
    }

    return String(first ?? "").localeCompare(String(second ?? ""), "zh-CN", {
      numeric: true,
    }) * multiplier;
  });
}

function renderResults() {
  fileCount.textContent = String(results.length);
  doneCount.textContent = String(results.filter((row) => row.status === "完成").length);
  errorCount.textContent = String(results.filter((row) => row.status === "失败").length);

  exportCsvButton.disabled = !results.some((row) => row.status === "完成");
  clearButton.disabled = results.length === 0;

  if (!results.length) {
    resultsBody.innerHTML = `<tr class="empty-row"><td colspan="13">还没有结果。选择 TIF 文件后会自动开始统计。</td></tr>`;
    statusText.textContent = "等待选择文件";
    return;
  }

  resultsBody.innerHTML = sortResults(results)
    .map((row) => {
      const statusClass = row.status === "完成" ? "status-ok" : "status-error";
      const statusLabel = row.status === "完成" ? "完成" : `失败：${row.error}`;
      return `
        <tr>
          <td title="${escapeHtml(row.name)}">${escapeHtml(row.name)}</td>
          <td>${formatInteger(row.width)}</td>
          <td>${formatInteger(row.height)}</td>
          <td>${formatInteger(row.pixels)}</td>
          <td>${escapeHtml(row.dtype)}</td>
          <td>${formatInteger(row.pages)}</td>
          <td>${formatNumber(row.mean)}</td>
          <td>${formatNumber(row.sum)}</td>
          <td>${formatNumber(row.min)}</td>
          <td>${formatNumber(row.max)}</td>
          <td>${formatNumber(row.std)}</td>
          <td>${formatNumber(row.median)}</td>
          <td class="${statusClass}" title="${escapeHtml(statusLabel)}">${escapeHtml(statusLabel)}</td>
        </tr>
      `;
    })
    .join("");

  const done = results.filter((row) => row.status === "完成").length;
  const failed = results.length - done;
  statusText.textContent = `已统计 ${done} 个文件${failed ? `，${failed} 个失败` : ""}`;
}

async function processFiles(fileList) {
  const files = Array.from(fileList).filter(isTiffFile);
  if (!files.length) {
    statusText.textContent = "没有选择 .tif/.tiff 文件";
    return;
  }

  results = [];
  renderResults();
  statusText.textContent = `正在统计 ${files.length} 个文件...`;

  for (const file of files) {
    const row = await processFile(file);
    results.push(row);
    renderResults();
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
}

function escapeCsvCell(value) {
  const text = value === null || value === undefined ? "" : String(value);
  if (/[",\n\r]/.test(text)) {
    return `"${text.replaceAll('"', '""')}"`;
  }
  return text;
}

function exportCsv() {
  const headers = [
    "文件名",
    "宽度",
    "高度",
    "像素数",
    "数据类型",
    "页数",
    "平均荧光强度",
    "总荧光强度",
    "最小值",
    "最大值",
    "标准差",
    "中位数",
    "状态",
    "错误信息",
  ];

  const csvRows = [
    headers.join(","),
    ...results.map((row) =>
      [
        row.name,
        row.width,
        row.height,
        row.pixels,
        row.dtype,
        row.pages,
        row.mean,
        row.sum,
        row.min,
        row.max,
        row.std,
        row.median,
        row.status,
        row.error,
      ]
        .map(escapeCsvCell)
        .join(","),
    ),
  ];

  const blob = new Blob([`\uFEFF${csvRows.join("\n")}`], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `免疫荧光强度统计结果_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

fileInput.addEventListener("change", (event) => {
  processFiles(event.target.files);
});

dropZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  dropZone.classList.add("drag-over");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("drag-over");
});

dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  dropZone.classList.remove("drag-over");
  processFiles(event.dataTransfer.files);
});

exportCsvButton.addEventListener("click", exportCsv);

clearButton.addEventListener("click", () => {
  results = [];
  fileInput.value = "";
  renderResults();
});

document.querySelectorAll("th[data-sort]").forEach((header) => {
  header.addEventListener("click", () => {
    const key = header.dataset.sort;
    sortState = {
      key,
      direction: sortState.key === key && sortState.direction === "asc" ? "desc" : "asc",
    };
    renderResults();
  });
});

setupAccessGate();
renderResults();

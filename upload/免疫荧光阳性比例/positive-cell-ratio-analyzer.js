const accessGate = document.getElementById("accessGate");
const gateForm = document.getElementById("gateForm");
const gateAnswer = document.getElementById("gateAnswer");
const gateMessage = document.getElementById("gateMessage");
const dapiInput = document.getElementById("dapiInput");
const targetInput = document.getElementById("targetInput");
const fileStatus = document.getElementById("fileStatus");
const sampleNameInput = document.getElementById("sampleNameInput");
const dapiSelect = document.getElementById("dapiSelect");
const targetSelect = document.getElementById("targetSelect");
const addPairButton = document.getElementById("addPairButton");
const reanalyzeButton = document.getElementById("reanalyzeButton");
const clearButton = document.getElementById("clearButton");
const exportButton = document.getElementById("exportButton");
const resultsBody = document.getElementById("resultsBody");
const analysisStatus = document.getElementById("analysisStatus");
const dapiCanvas = document.getElementById("dapiCanvas");
const targetCanvas = document.getElementById("targetCanvas");
const overlayCanvas = document.getElementById("overlayCanvas");

const controls = {
  dapiThreshold: document.getElementById("dapiThreshold"),
  targetThreshold: document.getElementById("targetThreshold"),
  minArea: document.getElementById("minArea"),
  expandRadius: document.getElementById("expandRadius"),
  positivePixelPercent: document.getElementById("positivePixelPercent"),
};

const valueLabels = {
  dapiThreshold: document.getElementById("dapiThresholdValue"),
  targetThreshold: document.getElementById("targetThresholdValue"),
  minArea: document.getElementById("minAreaValue"),
  expandRadius: document.getElementById("expandRadiusValue"),
  positivePixelPercent: document.getElementById("positivePixelPercentValue"),
};

const state = {
  dapiFiles: [],
  targetFiles: [],
  pairs: [],
  selectedPairId: null,
};

let fileId = 1;
let pairId = 1;

function unlockTool() {
  document.body.classList.remove("locked");
  accessGate.classList.add("hidden");
  sessionStorage.setItem("positiveCellRatioGatePassed", "true");
}

function setupAccessGate() {
  if (sessionStorage.getItem("positiveCellRatioGatePassed") === "true") {
    unlockTool();
    return;
  }

  gateAnswer.focus();
  gateForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (gateAnswer.value.trim() === "儿外") {
      unlockTool();
      return;
    }
    gateMessage.textContent = "答案不对，请重新回答。";
    gateAnswer.select();
  });
}

function isTiffFile(file) {
  return /\.(tif|tiff)$/i.test(file.name);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getParameters() {
  return {
    dapiThreshold: Number(controls.dapiThreshold.value),
    targetThreshold: Number(controls.targetThreshold.value),
    minArea: Number(controls.minArea.value),
    expandRadius: Number(controls.expandRadius.value),
    positivePixelPercent: Number(controls.positivePixelPercent.value),
  };
}

function syncParameterLabels() {
  for (const [key, input] of Object.entries(controls)) {
    valueLabels[key].textContent = input.value;
  }
}

function addFiles(kind, fileList) {
  const accepted = Array.from(fileList).filter(isTiffFile).map((file) => ({
    id: fileId++,
    file,
    name: file.name,
    image: null,
  }));

  if (kind === "dapi") {
    state.dapiFiles.push(...accepted);
  } else {
    state.targetFiles.push(...accepted);
  }

  renderFileSelectors();
}

function renderFileSelectors() {
  dapiSelect.innerHTML = state.dapiFiles
    .map((item) => `<option value="${item.id}">${escapeHtml(item.name)}</option>`)
    .join("");
  targetSelect.innerHTML = state.targetFiles
    .map((item) => `<option value="${item.id}">${escapeHtml(item.name)}</option>`)
    .join("");

  const ready = state.dapiFiles.length > 0 && state.targetFiles.length > 0;
  addPairButton.disabled = !ready;
  fileStatus.textContent = `DAPI：${state.dapiFiles.length} 张；目标通道：${state.targetFiles.length} 张`;
}

function findFileById(list, id) {
  return list.find((item) => String(item.id) === String(id));
}

function isLittleEndianTiff(buffer) {
  const header = new Uint8Array(buffer, 0, 2);
  if (header[0] === 0x49 && header[1] === 0x49) return true;
  if (header[0] === 0x4d && header[1] === 0x4d) return false;
  return true;
}

function normalizeValues(values) {
  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;
  for (const value of values) {
    const numericValue = Number(value);
    if (numericValue < min) min = numericValue;
    if (numericValue > max) max = numericValue;
  }

  const normalized = new Uint8ClampedArray(values.length);
  if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) {
    return normalized;
  }

  const scale = 255 / (max - min);
  for (let index = 0; index < values.length; index += 1) {
    normalized[index] = Math.max(0, Math.min(255, Math.round((Number(values[index]) - min) * scale)));
  }
  return normalized;
}

function bytesToTypedValues(rawValues, expectedPixels, bitsPerSample, buffer) {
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

  return rawValues;
}

function selectStrongestColorChannel(rawValues, expectedPixels, samplesPerPixel) {
  const sums = [0, 0, 0];
  const colorChannels = Math.min(samplesPerPixel, 3);
  for (let pixelIndex = 0; pixelIndex < expectedPixels; pixelIndex += 1) {
    const offset = pixelIndex * samplesPerPixel;
    for (let channelIndex = 0; channelIndex < colorChannels; channelIndex += 1) {
      sums[channelIndex] += Number(rawValues[offset + channelIndex]);
    }
  }

  let selectedChannel = 0;
  for (let channelIndex = 1; channelIndex < colorChannels; channelIndex += 1) {
    if (sums[channelIndex] > sums[selectedChannel]) selectedChannel = channelIndex;
  }

  const values = new rawValues.constructor(expectedPixels);
  for (let pixelIndex = 0; pixelIndex < expectedPixels; pixelIndex += 1) {
    values[pixelIndex] = rawValues[pixelIndex * samplesPerPixel + selectedChannel];
  }

  const names = ["红色通道", "绿色通道", "蓝色通道"];
  return { values, channelLabel: names[selectedChannel] };
}

async function decodeTiffFile(fileRecord) {
  if (fileRecord.image) return fileRecord.image;
  if (!window.UTIF) {
    throw new Error("TIF 解析库未加载，请确认 vendor/UTIF.min.js 存在");
  }

  const buffer = await fileRecord.file.arrayBuffer();
  const ifds = UTIF.decode(buffer);
  if (!ifds.length) throw new Error("无法识别 TIF 图像页");

  const firstPage = ifds[0];
  UTIF.decodeImage(buffer, firstPage);

  const width = firstPage.width || firstPage.t256?.[0];
  const height = firstPage.height || firstPage.t257?.[0];
  const bitsPerSample = Array.isArray(firstPage.t258) ? firstPage.t258.join("/") : firstPage.t258 || "8";
  const samplesPerPixel = firstPage.t277?.[0] || 1;
  const expectedPixels = width * height;

  if (!width || !height) throw new Error("无法读取图像宽高");
  if (!firstPage.data?.length) throw new Error("没有读取到像素数据");

  let values;
  let channelLabel = "单通道";
  if (samplesPerPixel === 1) {
    values = bytesToTypedValues(firstPage.data, expectedPixels, bitsPerSample, buffer);
  } else if ((samplesPerPixel === 3 || samplesPerPixel === 4) && firstPage.data.length === expectedPixels * samplesPerPixel) {
    const selected = selectStrongestColorChannel(firstPage.data, expectedPixels, samplesPerPixel);
    values = selected.values;
    channelLabel = `RGB 自动选择：${selected.channelLabel}`;
  } else {
    throw new Error(`暂不支持 ${samplesPerPixel} 个采样通道的 TIF 排列方式`);
  }

  fileRecord.image = {
    width,
    height,
    values,
    normalized: normalizeValues(values),
    pages: ifds.length,
    channelLabel,
  };
  return fileRecord.image;
}

function thresholdMask(values, threshold) {
  const mask = new Uint8Array(values.length);
  for (let index = 0; index < values.length; index += 1) {
    mask[index] = values[index] >= threshold ? 1 : 0;
  }
  return mask;
}

function connectedComponents(mask, width, height, minArea) {
  const visited = new Uint8Array(mask.length);
  const components = [];
  const stack = [];
  const neighbors = [
    [-1, -1], [0, -1], [1, -1],
    [-1, 0], [1, 0],
    [-1, 1], [0, 1], [1, 1],
  ];

  for (let start = 0; start < mask.length; start += 1) {
    if (!mask[start] || visited[start]) continue;

    const pixels = [];
    let minX = width;
    let minY = height;
    let maxX = 0;
    let maxY = 0;
    stack.push(start);
    visited[start] = 1;

    while (stack.length) {
      const index = stack.pop();
      pixels.push(index);
      const x = index % width;
      const y = Math.floor(index / width);
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;

      for (const [dx, dy] of neighbors) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
        const next = ny * width + nx;
        if (mask[next] && !visited[next]) {
          visited[next] = 1;
          stack.push(next);
        }
      }
    }

    if (pixels.length >= minArea) {
      components.push({ pixels, area: pixels.length, minX, minY, maxX, maxY });
    }
  }

  return components;
}

function classifyPositiveCells(components, targetMask, width, height, expandRadius, positivePixelPercent) {
  const stamp = new Int32Array(width * height);
  let stampId = 1;
  let positiveCount = 0;
  const positiveComponents = [];

  for (const component of components) {
    let regionArea = 0;
    let regionPositivePixels = 0;
    stampId += 1;

    for (const pixel of component.pixels) {
      const x = pixel % width;
      const y = Math.floor(pixel / width);
      for (let dy = -expandRadius; dy <= expandRadius; dy += 1) {
        const ny = y + dy;
        if (ny < 0 || ny >= height) continue;
        for (let dx = -expandRadius; dx <= expandRadius; dx += 1) {
          const nx = x + dx;
          if (nx < 0 || nx >= width) continue;
          if (dx * dx + dy * dy > expandRadius * expandRadius) continue;
          const regionIndex = ny * width + nx;
          if (stamp[regionIndex] === stampId) continue;
          stamp[regionIndex] = stampId;
          regionArea += 1;
          if (targetMask[regionIndex]) regionPositivePixels += 1;
        }
      }
    }

    const positivePixelRatio = regionArea ? (regionPositivePixels / regionArea) * 100 : 0;
    const isPositive = positivePixelRatio >= positivePixelPercent;
    if (isPositive) {
      positiveCount += 1;
      positiveComponents.push(component);
    }
    component.positivePixelRatio = positivePixelRatio;
    component.isPositive = isPositive;
  }

  return { positiveCount, positiveComponents };
}

function analyzePair(pair) {
  const params = getParameters();
  const dapiMask = thresholdMask(pair.dapiImage.normalized, params.dapiThreshold);
  const targetMask = thresholdMask(pair.targetImage.normalized, params.targetThreshold);
  const components = connectedComponents(dapiMask, pair.dapiImage.width, pair.dapiImage.height, params.minArea);
  const classification = classifyPositiveCells(
    components,
    targetMask,
    pair.dapiImage.width,
    pair.dapiImage.height,
    params.expandRadius,
    params.positivePixelPercent,
  );
  const totalCells = components.length;
  const positiveCells = classification.positiveCount;
  const positiveRatio = totalCells ? (positiveCells / totalCells) * 100 : 0;

  return {
    totalCells,
    positiveCells,
    positiveRatio,
    components,
    positiveComponents: classification.positiveComponents,
    dapiMask,
    targetMask,
    params,
  };
}

function fitCanvas(canvas, width, height) {
  canvas.width = width;
  canvas.height = height;
}

function drawGrayscale(canvas, image, tint) {
  fitCanvas(canvas, image.width, image.height);
  const ctx = canvas.getContext("2d");
  const imageData = ctx.createImageData(image.width, image.height);
  for (let index = 0; index < image.normalized.length; index += 1) {
    const value = image.normalized[index];
    const offset = index * 4;
    imageData.data[offset] = tint === "blue" ? Math.round(value * 0.35) : value;
    imageData.data[offset + 1] = tint === "green" ? value : Math.round(value * 0.35);
    imageData.data[offset + 2] = tint === "blue" ? value : Math.round(value * 0.35);
    imageData.data[offset + 3] = 255;
  }
  ctx.putImageData(imageData, 0, 0);
}

function drawOverlay(pair) {
  const result = pair.result;
  if (!result) return;

  fitCanvas(overlayCanvas, pair.dapiImage.width, pair.dapiImage.height);
  const ctx = overlayCanvas.getContext("2d");
  const imageData = ctx.createImageData(pair.dapiImage.width, pair.dapiImage.height);

  for (let index = 0; index < pair.dapiImage.normalized.length; index += 1) {
    const base = Math.round(pair.dapiImage.normalized[index] * 0.35);
    const offset = index * 4;
    imageData.data[offset] = base;
    imageData.data[offset + 1] = result.targetMask[index] ? 210 : base;
    imageData.data[offset + 2] = pair.dapiImage.normalized[index];
    imageData.data[offset + 3] = 255;
  }
  ctx.putImageData(imageData, 0, 0);

  ctx.lineWidth = Math.max(1, Math.round(pair.dapiImage.width / 500));
  for (const component of result.components) {
    ctx.strokeStyle = component.isPositive ? "#ff3b8a" : "#ffffff";
    ctx.strokeRect(
      component.minX,
      component.minY,
      component.maxX - component.minX + 1,
      component.maxY - component.minY + 1,
    );
  }
}

function drawPair(pair) {
  if (!pair?.dapiImage || !pair?.targetImage) return;
  drawGrayscale(dapiCanvas, pair.dapiImage, "blue");
  drawGrayscale(targetCanvas, pair.targetImage, "green");
  drawOverlay(pair);
}

function renderResults() {
  clearButton.disabled = state.pairs.length === 0;
  exportButton.disabled = !state.pairs.some((pair) => pair.result && pair.status === "完成");
  reanalyzeButton.disabled = !state.selectedPairId;

  if (!state.pairs.length) {
    resultsBody.innerHTML = `<tr class="empty-row"><td colspan="8">还没有分析结果。请先导入并配对图片。</td></tr>`;
    analysisStatus.textContent = "添加配对后开始分析";
    return;
  }

  resultsBody.innerHTML = state.pairs.map((pair) => {
    const selectedStyle = pair.id === state.selectedPairId ? ` style="background:#edf8fa"` : "";
    const ratio = pair.result ? `${pair.result.positiveRatio.toFixed(2)}%` : "";
    const params = pair.result
      ? `DAPI ${pair.result.params.dapiThreshold}；目标 ${pair.result.params.targetThreshold}；面积 ${pair.result.params.minArea}；半径 ${pair.result.params.expandRadius}；阳性 ${pair.result.params.positivePixelPercent}%`
      : "";
    const statusClass = pair.status === "完成" ? "status-ok" : pair.status === "失败" ? "status-error" : "";
    const statusText = pair.status === "失败" ? `失败：${pair.error}` : pair.status;

    return `
      <tr data-pair-id="${pair.id}"${selectedStyle}>
        <td>${escapeHtml(pair.sampleName)}</td>
        <td title="${escapeHtml(pair.dapi.name)}">${escapeHtml(pair.dapi.name)}</td>
        <td title="${escapeHtml(pair.target.name)}">${escapeHtml(pair.target.name)}</td>
        <td>${pair.result ? pair.result.totalCells : ""}</td>
        <td>${pair.result ? pair.result.positiveCells : ""}</td>
        <td>${ratio}</td>
        <td>${escapeHtml(params)}</td>
        <td class="${statusClass}" title="${escapeHtml(statusText)}">${escapeHtml(statusText)}</td>
      </tr>
    `;
  }).join("");

  const finished = state.pairs.filter((pair) => pair.status === "完成").length;
  analysisStatus.textContent = `共 ${state.pairs.length} 组，已完成 ${finished} 组`;

  document.querySelectorAll("tr[data-pair-id]").forEach((row) => {
    row.addEventListener("click", () => selectPair(Number(row.dataset.pairId)));
  });
}

async function runAnalysis(pair) {
  pair.status = "分析中";
  pair.error = "";
  renderResults();

  try {
    pair.dapiImage = await decodeTiffFile(pair.dapi);
    pair.targetImage = await decodeTiffFile(pair.target);
    if (pair.dapiImage.width !== pair.targetImage.width || pair.dapiImage.height !== pair.targetImage.height) {
      throw new Error("DAPI 图和目标图尺寸不一致");
    }
    pair.result = analyzePair(pair);
    pair.status = "完成";
    drawPair(pair);
  } catch (error) {
    pair.status = "失败";
    pair.error = error.message;
  }

  renderResults();
}

function selectPair(id) {
  state.selectedPairId = id;
  const pair = state.pairs.find((item) => item.id === id);
  renderResults();
  if (pair?.result) drawPair(pair);
}

async function addPair() {
  const dapi = findFileById(state.dapiFiles, dapiSelect.value);
  const target = findFileById(state.targetFiles, targetSelect.value);
  if (!dapi || !target) return;

  const sampleName = sampleNameInput.value.trim() || `样本 ${state.pairs.length + 1}`;
  const pair = {
    id: pairId++,
    sampleName,
    dapi,
    target,
    status: "等待分析",
    error: "",
    result: null,
  };
  state.pairs.push(pair);
  state.selectedPairId = pair.id;
  renderResults();
  await runAnalysis(pair);
}

function exportCsv() {
  const headers = [
    "样本名",
    "DAPI文件",
    "目标文件",
    "总细胞数",
    "阳性细胞数",
    "阳性比例%",
    "DAPI阈值",
    "目标阈值",
    "最小细胞核面积",
    "核周扩张半径",
    "阳性像素比例阈值%",
    "状态",
    "错误信息",
  ];

  const rows = state.pairs.map((pair) => [
    pair.sampleName,
    pair.dapi.name,
    pair.target.name,
    pair.result?.totalCells ?? "",
    pair.result?.positiveCells ?? "",
    pair.result ? pair.result.positiveRatio.toFixed(4) : "",
    pair.result?.params.dapiThreshold ?? "",
    pair.result?.params.targetThreshold ?? "",
    pair.result?.params.minArea ?? "",
    pair.result?.params.expandRadius ?? "",
    pair.result?.params.positivePixelPercent ?? "",
    pair.status,
    pair.error,
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => {
      const text = String(cell ?? "");
      return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
    }).join(","))
    .join("\n");

  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `免疫荧光阳性细胞比例_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

dapiInput.addEventListener("change", (event) => addFiles("dapi", event.target.files));
targetInput.addEventListener("change", (event) => addFiles("target", event.target.files));
addPairButton.addEventListener("click", addPair);
reanalyzeButton.addEventListener("click", async () => {
  const pair = state.pairs.find((item) => item.id === state.selectedPairId);
  if (pair) await runAnalysis(pair);
});
clearButton.addEventListener("click", () => {
  state.pairs = [];
  state.selectedPairId = null;
  renderResults();
});
exportButton.addEventListener("click", exportCsv);

for (const input of Object.values(controls)) {
  input.addEventListener("input", syncParameterLabels);
  input.addEventListener("change", async () => {
    const pair = state.pairs.find((item) => item.id === state.selectedPairId);
    if (pair) await runAnalysis(pair);
  });
}

setupAccessGate();
syncParameterLabels();
renderFileSelectors();
renderResults();

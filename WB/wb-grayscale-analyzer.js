const targetImageInput = document.getElementById("targetImageInput");
const referenceImageInput = document.getElementById("referenceImageInput");
const analysisMode = document.getElementById("analysisMode");
const imageStatus = document.getElementById("imageStatus");
const accessGate = document.getElementById("accessGate");
const gateForm = document.getElementById("gateForm");
const gateAnswer = document.getElementById("gateAnswer");
const gateMessage = document.getElementById("gateMessage");
const activeGroupInputs = document.querySelectorAll("input[name='activeGroup']");
const selectionModeInputs = document.querySelectorAll("input[name='selectionMode']");
const activeLaneSelect = document.getElementById("activeLaneSelect");
const copyTargetToReferenceButton = document.getElementById("copyTargetToReferenceButton");
const rotationAngle = document.getElementById("rotationAngle");
const rotateTargetButton = document.getElementById("rotateTargetButton");
const rotateReferenceButton = document.getElementById("rotateReferenceButton");
const deleteSelectedLaneButton = document.getElementById("deleteSelectedLaneButton");
const laneCount = document.getElementById("laneCount");
const backgroundMargin = document.getElementById("backgroundMargin");
const laneGap = document.getElementById("laneGap");
const laneCountValue = document.getElementById("laneCountValue");
const backgroundMarginValue = document.getElementById("backgroundMarginValue");
const laneGapValue = document.getElementById("laneGapValue");
const invertSignal = document.getElementById("invertSignal");
const controlLane = document.getElementById("controlLane");
const samplePrefix = document.getElementById("samplePrefix");
const analyzeButton = document.getElementById("analyzeButton");
const exportButton = document.getElementById("exportButton");
const exportAnnotatedButton = document.getElementById("exportAnnotatedButton");
const clearButton = document.getElementById("clearButton");
const resetLaneBoxesButton = document.getElementById("resetLaneBoxesButton");
const canvasStatus = document.getElementById("canvasStatus");
const resultStatus = document.getElementById("resultStatus");
const resultsBody = document.getElementById("resultsBody");
const laneEditorBody = document.getElementById("laneEditorBody");
const imageCanvas = document.getElementById("imageCanvas");
const ctx = imageCanvas.getContext("2d");

const state = {
  targetImage: null,
  referenceImage: null,
  activeGroup: "target",
  rois: {
    target: null,
    reference: null,
  },
  manualRects: {
    target: [],
    reference: [],
  },
  laneMeta: [],
  results: [],
  dragging: null,
  selectionMode: "row",
  selectedLaneIndex: 0,
  previousLaneCount: Number(laneCount.value),
};

function isTifFile(file) {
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

function formatNumber(value, digits = 2) {
  if (value === null || value === undefined || Number.isNaN(value)) return "";
  return Number(value).toFixed(digits);
}

function syncLabels() {
  const nextLaneCount = Number(laneCount.value);
  if (nextLaneCount !== state.previousLaneCount) {
    state.previousLaneCount = nextLaneCount;
    resetLaneBoxesFromRows();
    state.results = [];
  }
  laneCountValue.textContent = laneCount.value;
  backgroundMarginValue.textContent = backgroundMargin.value;
  laneGapValue.textContent = laneGap.value;
  renderControlLaneOptions();
  renderActiveLaneOptions();
  renderLaneEditor();
  drawCanvas();
}

function unlockTool() {
  document.body.classList.remove("locked");
  accessGate?.classList.add("hidden");
  try {
    sessionStorage.setItem("wbGatePassed", "true");
  } catch {
    // Private browsing modes may block storage; unlocking still works for this page load.
  }
}

function setupAccessGate() {
  if (!accessGate || !gateForm || !gateAnswer) return;
  try {
    if (sessionStorage.getItem("wbGatePassed") === "true") {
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

function renderControlLaneOptions() {
  if (!controlLane) return;
  const current = controlLane.value || "1";
  const count = Number(laneCount.value);
  controlLane.innerHTML = Array.from({ length: count }, (_, index) => {
    const lane = index + 1;
    return `<option value="${lane}">第 ${lane} 泳道</option>`;
  }).join("");
  controlLane.value = Number(current) <= count ? current : "1";
}

function renderActiveLaneOptions() {
  if (!activeLaneSelect) return;
  const count = Number(laneCount.value);
  const current = Math.min(Math.max(state.selectedLaneIndex + 1, 1), count);
  activeLaneSelect.innerHTML = Array.from({ length: count }, (_, index) => {
    const lane = index + 1;
    return `<option value="${lane}">第 ${lane} 泳道</option>`;
  }).join("");
  activeLaneSelect.value = String(current);
  state.selectedLaneIndex = current - 1;
}

function normalize(values) {
  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;
  for (const value of values) {
    const number = Number(value);
    if (number < min) min = number;
    if (number > max) max = number;
  }

  const output = new Uint8ClampedArray(values.length);
  if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) return output;
  const scale = 255 / (max - min);
  for (let index = 0; index < values.length; index += 1) {
    output[index] = Math.max(0, Math.min(255, Math.round((Number(values[index]) - min) * scale)));
  }
  return output;
}

function isLittleEndianTiff(buffer) {
  const header = new Uint8Array(buffer, 0, 2);
  if (header[0] === 0x49 && header[1] === 0x49) return true;
  if (header[0] === 0x4d && header[1] === 0x4d) return false;
  return true;
}

function bytesToValues(rawValues, expectedPixels, bitsPerSample, buffer) {
  const bitDepth = Number(String(bitsPerSample).split("/")[0] || 8);
  if (rawValues.length === expectedPixels) return rawValues;

  if (bitDepth === 16 && rawValues.length === expectedPixels * 2) {
    const dataView = new DataView(rawValues.buffer, rawValues.byteOffset, rawValues.byteLength);
    const values = new Uint16Array(expectedPixels);
    const littleEndian = isLittleEndianTiff(buffer);
    for (let index = 0; index < expectedPixels; index += 1) {
      values[index] = dataView.getUint16(index * 2, littleEndian);
    }
    return values;
  }

  return rawValues;
}

function selectStrongestChannel(rawValues, expectedPixels, samplesPerPixel) {
  const sums = [0, 0, 0];
  const channels = Math.min(samplesPerPixel, 3);
  for (let pixel = 0; pixel < expectedPixels; pixel += 1) {
    const offset = pixel * samplesPerPixel;
    for (let channel = 0; channel < channels; channel += 1) {
      sums[channel] += Number(rawValues[offset + channel]);
    }
  }

  let selected = 0;
  for (let channel = 1; channel < channels; channel += 1) {
    if (sums[channel] > sums[selected]) selected = channel;
  }

  const values = new rawValues.constructor(expectedPixels);
  for (let pixel = 0; pixel < expectedPixels; pixel += 1) {
    values[pixel] = rawValues[pixel * samplesPerPixel + selected];
  }
  return values;
}

async function decodeTif(file) {
  if (!window.UTIF) throw new Error("TIF 解析库未加载");
  const buffer = await file.arrayBuffer();
  const ifds = UTIF.decode(buffer);
  if (!ifds.length) throw new Error("无法识别 TIF 图像页");
  const page = ifds[0];
  UTIF.decodeImage(buffer, page);

  const width = page.width || page.t256?.[0];
  const height = page.height || page.t257?.[0];
  const expectedPixels = width * height;
  const bitsPerSample = Array.isArray(page.t258) ? page.t258.join("/") : page.t258 || "8";
  const samplesPerPixel = page.t277?.[0] || 1;
  if (!width || !height || !page.data?.length) throw new Error("TIF 图像数据不完整");

  let values;
  if (samplesPerPixel === 1) {
    values = bytesToValues(page.data, expectedPixels, bitsPerSample, buffer);
  } else if ((samplesPerPixel === 3 || samplesPerPixel === 4) && page.data.length === expectedPixels * samplesPerPixel) {
    values = selectStrongestChannel(page.data, expectedPixels, samplesPerPixel);
  } else {
    throw new Error(`暂不支持 ${samplesPerPixel} 个采样通道的 TIF`);
  }

  return {
    name: file.name,
    width,
    height,
    values,
    normalized: normalize(values),
  };
}

async function decodeRaster(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const localCtx = canvas.getContext("2d");
    localCtx.drawImage(image, 0, 0);
    const imageData = localCtx.getImageData(0, 0, canvas.width, canvas.height);
    const values = new Uint8ClampedArray(canvas.width * canvas.height);
    for (let index = 0; index < values.length; index += 1) {
      const offset = index * 4;
      values[index] = Math.round(
        imageData.data[offset] * 0.299 +
          imageData.data[offset + 1] * 0.587 +
          imageData.data[offset + 2] * 0.114,
      );
    }
    return {
      name: file.name,
      width: canvas.width,
      height: canvas.height,
      values,
      normalized: values,
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function loadImageFile(file) {
  if (isTifFile(file)) return await decodeTif(file);
  return await decodeRaster(file);
}

function activeDisplayImage() {
  if (state.activeGroup === "reference" && analysisMode.value === "separateImage" && state.referenceImage) {
    return state.referenceImage;
  }
  return state.targetImage;
}

function scaleRectToImage(rect) {
  return {
    x: Math.max(0, Math.round(Math.min(rect.x, rect.x + rect.w))),
    y: Math.max(0, Math.round(Math.min(rect.y, rect.y + rect.h))),
    w: Math.max(1, Math.round(Math.abs(rect.w))),
    h: Math.max(1, Math.round(Math.abs(rect.h))),
  };
}

function clampRect(rect, image) {
  const normalized = scaleRectToImage(rect);
  const x = Math.max(0, Math.min(image.width - 1, normalized.x));
  const y = Math.max(0, Math.min(image.height - 1, normalized.y));
  return {
    x,
    y,
    w: Math.max(1, Math.min(normalized.w, image.width - x)),
    h: Math.max(1, Math.min(normalized.h, image.height - y)),
  };
}

function normalizeDegrees(degrees) {
  const parsed = Number(degrees);
  return Number.isFinite(parsed) ? parsed : 0;
}

function getRotationFrame(oldWidth, oldHeight, degrees) {
  const radians = (normalizeDegrees(degrees) * Math.PI) / 180;
  const sin = Math.sin(radians);
  const cos = Math.cos(radians);
  return {
    radians,
    sin,
    cos,
    oldCenterX: oldWidth / 2,
    oldCenterY: oldHeight / 2,
    newWidth: Math.max(1, Math.ceil(Math.abs(oldWidth * cos) + Math.abs(oldHeight * sin))),
    newHeight: Math.max(1, Math.ceil(Math.abs(oldWidth * sin) + Math.abs(oldHeight * cos))),
  };
}

function rotatePoint(point, frame) {
  const dx = point.x - frame.oldCenterX;
  const dy = point.y - frame.oldCenterY;
  return {
    x: dx * frame.cos - dy * frame.sin + frame.newWidth / 2,
    y: dx * frame.sin + dy * frame.cos + frame.newHeight / 2,
  };
}

function rotateImage(image, degrees) {
  const frame = getRotationFrame(image.width, image.height, degrees);
  const sourceCanvas = document.createElement("canvas");
  sourceCanvas.width = image.width;
  sourceCanvas.height = image.height;
  const sourceCtx = sourceCanvas.getContext("2d");
  const sourceData = sourceCtx.createImageData(image.width, image.height);
  for (let index = 0; index < image.normalized.length; index += 1) {
    const value = image.normalized[index];
    const offset = index * 4;
    sourceData.data[offset] = value;
    sourceData.data[offset + 1] = value;
    sourceData.data[offset + 2] = value;
    sourceData.data[offset + 3] = 255;
  }
  sourceCtx.putImageData(sourceData, 0, 0);

  const targetCanvas = document.createElement("canvas");
  targetCanvas.width = frame.newWidth;
  targetCanvas.height = frame.newHeight;
  const targetCtx = targetCanvas.getContext("2d");
  targetCtx.fillStyle = "black";
  targetCtx.fillRect(0, 0, targetCanvas.width, targetCanvas.height);
  targetCtx.translate(frame.newWidth / 2, frame.newHeight / 2);
  targetCtx.rotate(frame.radians);
  targetCtx.drawImage(sourceCanvas, -image.width / 2, -image.height / 2);

  const targetData = targetCtx.getImageData(0, 0, targetCanvas.width, targetCanvas.height);
  const normalized = new Uint8ClampedArray(frame.newWidth * frame.newHeight);
  for (let index = 0; index < normalized.length; index += 1) {
    normalized[index] = targetData.data[index * 4];
  }

  return {
    ...image,
    width: frame.newWidth,
    height: frame.newHeight,
    values: normalized,
    normalized,
  };
}

function rotateRect(rect, oldWidth, oldHeight, degrees) {
  if (!rect) return null;
  const frame = getRotationFrame(oldWidth, oldHeight, degrees);
  const normalized = scaleRectToImage(rect);
  const points = [
    { x: normalized.x, y: normalized.y },
    { x: normalized.x + normalized.w, y: normalized.y },
    { x: normalized.x, y: normalized.y + normalized.h },
    { x: normalized.x + normalized.w, y: normalized.y + normalized.h },
  ].map((point) => rotatePoint(point, frame));
  const minX = Math.min(...points.map((point) => point.x));
  const minY = Math.min(...points.map((point) => point.y));
  const maxX = Math.max(...points.map((point) => point.x));
  const maxY = Math.max(...points.map((point) => point.y));
  return {
    x: Math.max(0, Math.round(minX)),
    y: Math.max(0, Math.round(minY)),
    w: Math.max(1, Math.round(maxX - minX)),
    h: Math.max(1, Math.round(maxY - minY)),
  };
}

function rotateGroupRects(group, oldWidth, oldHeight, degrees) {
  state.rois[group] = rotateRect(state.rois[group], oldWidth, oldHeight, degrees);
  state.manualRects[group] = state.manualRects[group].map((rect) => rotateRect(rect, oldWidth, oldHeight, degrees));
}

function rotateTargetImage() {
  if (!state.targetImage) return;
  const degrees = normalizeDegrees(rotationAngle.value);
  if (!degrees) return;
  const oldWidth = state.targetImage.width;
  const oldHeight = state.targetImage.height;
  state.targetImage = rotateImage(state.targetImage, degrees);
  rotateGroupRects("target", oldWidth, oldHeight, degrees);
  if (analysisMode.value === "sameImage") rotateGroupRects("reference", oldWidth, oldHeight, degrees);
  state.results = [];
  renderLaneEditor();
  drawCanvas();
  renderResults();
}

function rotateReferenceImage() {
  if (!state.referenceImage) return;
  const degrees = normalizeDegrees(rotationAngle.value);
  if (!degrees) return;
  const oldWidth = state.referenceImage.width;
  const oldHeight = state.referenceImage.height;
  state.referenceImage = rotateImage(state.referenceImage, degrees);
  rotateGroupRects("reference", oldWidth, oldHeight, degrees);
  state.results = [];
  renderLaneEditor();
  drawCanvas();
  renderResults();
}

function autoLaneRects(rowRoi) {
  if (!rowRoi) return [];
  const rect = scaleRectToImage(rowRoi);
  const count = Number(laneCount.value);
  const gap = Number(laneGap.value);
  const totalGap = gap * (count - 1);
  const laneWidth = Math.max(1, (rect.w - totalGap) / count);
  return Array.from({ length: count }, (_, index) => ({
    x: Math.round(rect.x + index * (laneWidth + gap)),
    y: rect.y,
    w: Math.round(laneWidth),
    h: rect.h,
  }));
}

function ensureLaneMeta() {
  const count = Number(laneCount.value);
  while (state.laneMeta.length < count) {
    state.laneMeta.push({
      group: "1",
      isControl: state.laneMeta.length === 0,
    });
  }
  if (state.laneMeta.length > count) {
    state.laneMeta.length = count;
  }
}

function ensureManualRects() {
  ensureLaneMeta();
  for (const group of ["target", "reference"]) {
    const autoRects = autoLaneRects(state.rois[group]);
    while (state.manualRects[group].length < Number(laneCount.value)) {
      const next = autoRects[state.manualRects[group].length];
      state.manualRects[group].push(next ? { ...next } : null);
    }
    if (state.manualRects[group].length > Number(laneCount.value)) {
      state.manualRects[group].length = Number(laneCount.value);
    }
  }
}

function resetLaneBoxesFromRows(group = "both") {
  if (group === "target" || group === "both") {
    state.manualRects.target = autoLaneRects(state.rois.target).map((rect) => ({ ...rect }));
  }
  if (group === "reference" || group === "both") {
    state.manualRects.reference = autoLaneRects(state.rois.reference).map((rect) => ({ ...rect }));
  }
  ensureManualRects();
}

function getLaneRects(group) {
  ensureManualRects();
  return state.manualRects[group].map((rect) => (rect ? scaleRectToImage(rect) : null));
}

function pixelSignal(image, index) {
  const value = image.normalized[index];
  return invertSignal.checked ? 255 - value : value;
}

function measureRect(image, rect, margin) {
  const x0 = Math.max(0, rect.x);
  const y0 = Math.max(0, rect.y);
  const x1 = Math.min(image.width, rect.x + rect.w);
  const y1 = Math.min(image.height, rect.y + rect.h);

  let rawIntegrated = 0;
  let area = 0;
  for (let y = y0; y < y1; y += 1) {
    for (let x = x0; x < x1; x += 1) {
      rawIntegrated += pixelSignal(image, y * image.width + x);
      area += 1;
    }
  }

  const bx0 = Math.max(0, x0 - margin);
  const by0 = Math.max(0, y0 - margin);
  const bx1 = Math.min(image.width, x1 + margin);
  const by1 = Math.min(image.height, y1 + margin);
  let backgroundSum = 0;
  let backgroundArea = 0;
  for (let y = by0; y < by1; y += 1) {
    for (let x = bx0; x < bx1; x += 1) {
      const insideBand = x >= x0 && x < x1 && y >= y0 && y < y1;
      if (insideBand) continue;
      backgroundSum += pixelSignal(image, y * image.width + x);
      backgroundArea += 1;
    }
  }

  const backgroundMean = backgroundArea ? backgroundSum / backgroundArea : 0;
  const backgroundCorrected = rawIntegrated - backgroundMean * area;
  return {
    rawIntegrated,
    backgroundCorrected,
    meanGray: area ? rawIntegrated / area : 0,
    backgroundMean,
    area,
  };
}

function analyzeBandGroup() {
  if (!state.targetImage || !state.rois.target) {
    throw new Error("请先导入目标图并框选目标条带区域");
  }

  const mode = analysisMode.value;
  const useReference = mode !== "targetOnly";
  const referenceImage = mode === "separateImage" ? state.referenceImage : state.targetImage;
  if (useReference && (!referenceImage || !state.rois.reference)) {
    throw new Error("当前模式需要导入/框选内参条带区域");
  }

  const margin = Number(backgroundMargin.value);
  const targetRects = getLaneRects("target");
  const referenceRects = useReference ? getLaneRects("reference") : [];
  const prefix = samplePrefix.value.trim() || "Lane";
  const rows = [];

  for (let index = 0; index < targetRects.length; index += 1) {
    if (!targetRects[index]) {
      throw new Error(`第 ${index + 1} 泳道缺少目标框`);
    }
    if (useReference && !referenceRects[index]) {
      throw new Error(`第 ${index + 1} 泳道缺少内参框`);
    }
    const targetMeasure = measureRect(state.targetImage, targetRects[index], margin);
    const referenceMeasure = useReference ? measureRect(referenceImage, referenceRects[index], margin) : null;
    const normalizedValue = referenceMeasure?.backgroundCorrected
      ? targetMeasure.backgroundCorrected / referenceMeasure.backgroundCorrected
      : null;
    rows.push({
      lane: index + 1,
      sampleName: `${prefix}-${index + 1}`,
      group: state.laneMeta[index]?.group || "1",
      isControl: !!state.laneMeta[index]?.isControl,
      targetRect: targetRects[index],
      referenceRect: referenceRects[index] || null,
      target: targetMeasure,
      reference: referenceMeasure,
      normalizedValue,
      relativeExpression: null,
    });
  }

  const groupControlValues = new Map();
  for (const row of rows) {
    if (!row.isControl) continue;
    const baseValue = row.normalizedValue ?? row.target.backgroundCorrected;
    if (!groupControlValues.has(row.group)) groupControlValues.set(row.group, []);
    groupControlValues.get(row.group).push(baseValue);
  }

  const groupControls = new Map();
  for (const [group, controlValues] of groupControlValues.entries()) {
    const validValues = controlValues.filter((value) => Number.isFinite(value));
    if (validValues.length) {
      const meanControlValue = validValues.reduce((sum, value) => sum + value, 0) / validValues.length;
      groupControls.set(group, meanControlValue);
    }
  }

  for (const row of rows) {
    if (!groupControls.has(row.group)) {
      groupControls.set(row.group, row.normalizedValue ?? row.target.backgroundCorrected);
    }
  }
  for (const row of rows) {
    const baseValue = row.normalizedValue ?? row.target.backgroundCorrected;
    const controlValue = groupControls.get(row.group);
    row.relativeExpression = controlValue ? baseValue / controlValue : null;
  }

  state.results = rows;
  return rows;
}

function imageToCanvasData(image) {
  const data = ctx.createImageData(image.width, image.height);
  for (let index = 0; index < image.normalized.length; index += 1) {
    const value = image.normalized[index];
    const offset = index * 4;
    data.data[offset] = value;
    data.data[offset + 1] = value;
    data.data[offset + 2] = value;
    data.data[offset + 3] = 255;
  }
  return data;
}

function drawRect(rect, color, label) {
  if (!rect) return;
  const normalized = scaleRectToImage(rect);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, Math.round(imageCanvas.width / 500));
  ctx.strokeRect(normalized.x, normalized.y, normalized.w, normalized.h);
  if (label) {
    ctx.fillStyle = color;
    ctx.font = `${Math.max(12, Math.round(imageCanvas.width / 80))}px Microsoft YaHei, Arial`;
    ctx.fillText(label, normalized.x + 4, Math.max(14, normalized.y - 5));
  }
  ctx.restore();
}

function drawCanvas() {
  const image = activeDisplayImage();
  if (!image) {
    ctx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    return;
  }

  imageCanvas.width = image.width;
  imageCanvas.height = image.height;
  ctx.putImageData(imageToCanvasData(image), 0, 0);

  if (analysisMode.value !== "separateImage" || state.activeGroup === "target") {
    drawRect(state.rois.target, "rgba(24, 169, 153, 0.95)", "目标");
    getLaneRects("target").forEach((rect, index) => drawRect(rect, "rgba(24, 169, 153, 0.65)", `${index + 1}`));
  }

  if (analysisMode.value !== "targetOnly") {
    if (analysisMode.value !== "separateImage" || state.activeGroup === "reference") {
      drawRect(state.rois.reference, "rgba(224, 138, 30, 0.95)", "内参");
      getLaneRects("reference").forEach((rect, index) => drawRect(rect, "rgba(224, 138, 30, 0.65)", `${index + 1}`));
    }
  }

  const selectedRect = getLaneRects(state.activeGroup)[state.selectedLaneIndex];
  if (selectedRect) {
    drawRect(selectedRect, "rgba(255, 214, 64, 0.98)", `选中 ${state.selectedLaneIndex + 1}`);
  }
}

function updateButtons() {
  analyzeButton.disabled = !state.targetImage || !state.rois.target;
  copyTargetToReferenceButton.disabled = !state.rois.target;
  rotateTargetButton.disabled = !state.targetImage;
  rotateReferenceButton.disabled = !state.referenceImage;
  deleteSelectedLaneButton.disabled = !getLaneRects(state.activeGroup)[state.selectedLaneIndex];
  exportButton.disabled = state.results.length === 0;
  exportAnnotatedButton.disabled = state.results.length === 0;
  clearButton.disabled = state.results.length === 0;
  resetLaneBoxesButton.disabled = !state.rois.target && !state.rois.reference;
}

function renderResults() {
  updateButtons();
  if (!state.results.length) {
    resultsBody.innerHTML = `<tr class="empty-row"><td colspan="9">还没有结果。框选条带行后点击“分析灰度”。</td></tr>`;
    resultStatus.textContent = "等待分析";
    return;
  }

  resultsBody.innerHTML = state.results.map((row) => `
    <tr>
      <td>${escapeHtml(row.sampleName)}</td>
      <td>${escapeHtml(row.group)}${row.isControl ? "（对照）" : ""}</td>
      <td>${formatNumber(row.target.rawIntegrated)}</td>
      <td>${formatNumber(row.target.backgroundCorrected)}</td>
      <td>${formatNumber(row.target.meanGray)}</td>
      <td>${row.reference ? formatNumber(row.reference.backgroundCorrected) : ""}</td>
      <td>${row.normalizedValue === null ? "" : formatNumber(row.normalizedValue, 4)}</td>
      <td>${row.relativeExpression === null ? "" : formatNumber(row.relativeExpression, 4)}</td>
      <td>${row.target.area}</td>
    </tr>
  `).join("");
  resultStatus.textContent = `已分析 ${state.results.length} 条泳道`;
}

function canvasPoint(event) {
  const rect = imageCanvas.getBoundingClientRect();
  const scaleX = imageCanvas.width / rect.width;
  const scaleY = imageCanvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

function setActiveRoi(rect) {
  state.rois[state.activeGroup] = scaleRectToImage(rect);
  resetLaneBoxesFromRows(state.activeGroup);
  renderLaneEditor();
  drawCanvas();
  updateButtons();
}

function pointInRect(point, rect) {
  if (!rect) return false;
  const normalized = scaleRectToImage(rect);
  return (
    point.x >= normalized.x &&
    point.x <= normalized.x + normalized.w &&
    point.y >= normalized.y &&
    point.y <= normalized.y + normalized.h
  );
}

function findLaneAtPoint(point) {
  const rects = getLaneRects(state.activeGroup);
  for (let index = rects.length - 1; index >= 0; index -= 1) {
    if (pointInRect(point, rects[index])) return index;
  }
  return -1;
}

function selectLane(index) {
  state.selectedLaneIndex = Math.min(Math.max(index, 0), Number(laneCount.value) - 1);
  if (activeLaneSelect) activeLaneSelect.value = String(state.selectedLaneIndex + 1);
}

function setManualLaneRect(group, index, rect) {
  const image = activeDisplayImage();
  if (!image) return;
  ensureManualRects();
  state.manualRects[group][index] = clampRect(rect, image);
  if (!state.rois[group]) state.rois[group] = { ...state.manualRects[group][index] };
  state.results = [];
  renderLaneEditor();
  drawCanvas();
  updateButtons();
}

function deleteSelectedLaneRect() {
  ensureManualRects();
  state.manualRects[state.activeGroup][state.selectedLaneIndex] = null;
  state.results = [];
  renderLaneEditor();
  drawCanvas();
  renderResults();
}

function renderLaneEditor() {
  ensureManualRects();
  const count = Number(laneCount.value);
  if (!state.rois.target && !state.rois.reference) {
    laneEditorBody.innerHTML = `<tr class="empty-row"><td colspan="11">框选条带行后会生成可微调的泳道框。</td></tr>`;
    return;
  }

  laneEditorBody.innerHTML = Array.from({ length: count }, (_, index) => {
    const target = state.manualRects.target[index];
    const reference = state.manualRects.reference[index];
    const meta = state.laneMeta[index];
    return `
      <tr>
        <td>${index + 1}</td>
        <td><input type="text" data-lane="${index}" data-meta="group" value="${escapeHtml(meta.group)}" /></td>
        <td><input type="checkbox" data-lane="${index}" data-meta="isControl" ${meta.isControl ? "checked" : ""} /></td>
        ${renderRectInputs(index, "target", target)}
        ${renderRectInputs(index, "reference", reference)}
      </tr>
    `;
  }).join("");

  laneEditorBody.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", handleLaneEditorInput);
    input.addEventListener("change", handleLaneEditorInput);
  });
}

function renderRectInputs(laneIndex, group, rect) {
  const safe = rect || { x: "", y: "", w: "", h: "" };
  return ["x", "y", "w", "h"].map((field) => `
    <td>
      <input
        type="number"
        data-lane="${laneIndex}"
        data-group="${group}"
        data-field="${field}"
        value="${safe[field] ?? ""}"
      />
    </td>
  `).join("");
}

function handleLaneEditorInput(event) {
  const input = event.target;
  const laneIndex = Number(input.dataset.lane);
  if (input.dataset.meta === "group") {
    state.laneMeta[laneIndex].group = input.value.trim() || "1";
  } else if (input.dataset.meta === "isControl") {
    state.laneMeta[laneIndex].isControl = input.checked;
  } else {
    const group = input.dataset.group;
    const field = input.dataset.field;
    if (!state.manualRects[group][laneIndex]) {
      state.manualRects[group][laneIndex] = { x: 0, y: 0, w: 1, h: 1 };
    }
    state.manualRects[group][laneIndex][field] = Number(input.value);
  }
  state.results = [];
  drawCanvas();
  renderResults();
}

function exportCsv() {
  const headers = [
    "泳道",
    "样本名",
    "分组",
    "是否组内对照",
    "目标原始积分灰度",
    "目标背景扣除灰度",
    "目标平均灰度",
    "目标背景均值",
    "内参背景扣除灰度",
    "归一化值",
    "相对表达量",
    "条带面积",
  ];
  const rows = state.results.map((row) => [
    row.lane,
    row.sampleName,
    row.group,
    row.isControl ? "是" : "否",
    row.target.rawIntegrated,
    row.target.backgroundCorrected,
    row.target.meanGray,
    row.target.backgroundMean,
    row.reference?.backgroundCorrected ?? "",
    row.normalizedValue ?? "",
    row.relativeExpression ?? "",
    row.target.area,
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
  link.download = `WB条带灰度分析_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function exportAnnotatedImage() {
  drawCanvas();
  const link = document.createElement("a");
  link.href = imageCanvas.toDataURL("image/png");
  link.download = `WB条带标注_${new Date().toISOString().slice(0, 10)}.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

targetImageInput.addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    state.targetImage = await loadImageFile(file);
    imageStatus.textContent = `目标图：${state.targetImage.name}`;
    canvasStatus.textContent = "已导入目标图。拖拽框选目标条带行。";
    state.activeGroup = "target";
    document.querySelector("input[name='activeGroup'][value='target']").checked = true;
    drawCanvas();
    updateButtons();
  } catch (error) {
    imageStatus.textContent = `目标图读取失败：${error.message}`;
  }
});

referenceImageInput.addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    state.referenceImage = await loadImageFile(file);
    imageStatus.textContent = `目标图：${state.targetImage?.name || "未导入"}；内参图：${state.referenceImage.name}`;
    updateButtons();
  } catch (error) {
    imageStatus.textContent = `内参图读取失败：${error.message}`;
  }
});

activeGroupInputs.forEach((input) => {
  input.addEventListener("change", () => {
    state.activeGroup = input.value;
    drawCanvas();
    updateButtons();
  });
});

selectionModeInputs.forEach((input) => {
  input.addEventListener("change", () => {
    state.selectionMode = input.value;
    state.dragging = null;
    drawCanvas();
  });
});

activeLaneSelect?.addEventListener("change", () => {
  selectLane(Number(activeLaneSelect.value) - 1);
  drawCanvas();
  updateButtons();
});

analysisMode.addEventListener("change", () => {
  drawCanvas();
  updateButtons();
});

rotateTargetButton.addEventListener("click", rotateTargetImage);
rotateReferenceButton.addEventListener("click", rotateReferenceImage);
deleteSelectedLaneButton.addEventListener("click", deleteSelectedLaneRect);

copyTargetToReferenceButton.addEventListener("click", () => {
  if (!state.rois.target) return;
  state.rois.reference = { ...state.rois.target };
  state.manualRects.reference = state.manualRects.target.map((rect) => (rect ? { ...rect } : null));
  renderLaneEditor();
  drawCanvas();
  updateButtons();
});

resetLaneBoxesButton.addEventListener("click", () => {
  resetLaneBoxesFromRows();
  state.results = [];
  renderLaneEditor();
  drawCanvas();
  renderResults();
});

imageCanvas.addEventListener("mousedown", (event) => {
  if (!activeDisplayImage()) return;
  const start = canvasPoint(event);
  const laneIndex = findLaneAtPoint(start);
  if (laneIndex >= 0) {
    selectLane(laneIndex);
    state.dragging = {
      mode: "moveLane",
      start,
      laneIndex,
      originalRect: { ...getLaneRects(state.activeGroup)[laneIndex] },
    };
    drawCanvas();
    updateButtons();
    return;
  }

  if (state.selectionMode === "single") {
    state.dragging = {
      mode: "drawLane",
      start,
      current: start,
      laneIndex: state.selectedLaneIndex,
    };
    setManualLaneRect(state.activeGroup, state.selectedLaneIndex, { x: start.x, y: start.y, w: 1, h: 1 });
    drawCanvas();
    return;
  }
  state.dragging = { mode: "row", start, current: start };
});

imageCanvas.addEventListener("mousemove", (event) => {
  if (!state.dragging) return;
  const current = canvasPoint(event);
  if (state.dragging.mode === "moveLane") {
    const { start, originalRect, laneIndex } = state.dragging;
    setManualLaneRect(state.activeGroup, laneIndex, {
      ...originalRect,
      x: originalRect.x + current.x - start.x,
      y: originalRect.y + current.y - start.y,
    });
    return;
  }
  if (state.dragging.mode === "drawLane") {
    const { start, laneIndex } = state.dragging;
    setManualLaneRect(state.activeGroup, laneIndex, {
      x: start.x,
      y: start.y,
      w: current.x - start.x,
      h: current.y - start.y,
    });
    return;
  }
  state.dragging.current = current;
  const { start } = state.dragging;
  setActiveRoi({ x: start.x, y: start.y, w: current.x - start.x, h: current.y - start.y });
});

window.addEventListener("mouseup", () => {
  state.dragging = null;
});

[laneCount, backgroundMargin, laneGap].forEach((input) => {
  input.addEventListener("input", syncLabels);
});

invertSignal.addEventListener("change", () => {
  if (state.results.length) {
    state.results = [];
    renderResults();
  }
});

analyzeButton.addEventListener("click", () => {
  try {
    state.results = analyzeBandGroup();
    resultStatus.textContent = "分析完成";
  } catch (error) {
    state.results = [];
    resultStatus.textContent = error.message;
  }
  drawCanvas();
  renderResults();
});

exportButton.addEventListener("click", exportCsv);
exportAnnotatedButton.addEventListener("click", exportAnnotatedImage);
clearButton.addEventListener("click", () => {
  state.results = [];
  renderResults();
});

setupAccessGate();
syncLabels();
renderResults();

// SVG path distance provides the position and tangent of a moving car.
export function pointOnPath(path, progress) {
  const length = path.getTotalLength();
  const distance = Math.max(0, Math.min(length, progress * length));
  const point = path.getPointAtLength(distance);
  const a = path.getPointAtLength(Math.max(0, distance - 1));
  const b = path.getPointAtLength(Math.min(length, distance + 1));
  const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90;
  return { x: point.x, y: point.y, angle };
}
export function moveAlongPath(path, element, progress) {
  const { x, y, angle } = pointOnPath(path, progress);
  element.setAttribute("transform", `translate(${x} ${y}) rotate(${angle})`);
}

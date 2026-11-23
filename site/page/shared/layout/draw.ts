import { ColorValue } from "@acryps/style";
import { SectionPosition } from "@packtrack/layout";
import { LayoutComponent } from ".";

// getTilesInRange only renders correctly when its first argument is the position that is reached
// by walking forward from the second (it throws for a wrong order spanning multiple sections, and
// silently returns a negative-width offset for a wrong order within a single section) - callers of
// drawTrail shouldn't have to know or care about this, so figure out the right order ourselves
function trailBetween(from: SectionPosition, to: SectionPosition) {
	try {
		const trail = from.section.getTilesInRange(from, to);

		if (trail.offset.end >= trail.offset.start) {
			return { trail, swapped: false };
		}
	} catch {}

	return { trail: to.section.getTilesInRange(to, from), swapped: true };
}

// draws the tiles between from and to, only showing the segment between the two positions
export function drawTrail(layout: LayoutComponent, from: SectionPosition, to: SectionPosition, color: ColorValue) {
	const { trail, swapped } = trailBetween(from, to);

	const pathSegments = [];
	let length = 0;

	for (let tile of trail.tiles) {
		pathSegments.push(tile.pattern.path(pathSegments.length != 0, tile.x, tile.y));
		length += tile.pattern.length;
	}

	const path = document.createElementNS(layout.canvas.namespaceURI, 'path') as SVGPathElement;
	path.setAttribute('ui-marker', '');
	path.setAttribute('stroke', color.toString());
	path.setAttribute('d', pathSegments.join(' '));
	path.setAttribute('pathLength', length.toString());

	path.setAttribute('stroke-dasharray', [
		0,
		trail.offset.start,
		trail.offset.end - trail.offset.start,
		length
	].join(' '));

	return {
		path,
		length,

		// offsets of the original `from`/`to` arguments along the path, regardless of which
		// direction the tiles actually had to be walked in to render the visible segment correctly
		from: swapped ? trail.offset.end : trail.offset.start,
		to: swapped ? trail.offset.start : trail.offset.end
	};
}

// converts a pattern-length offset (as used for stroke-dasharray/pathLength) into an actual point on the path
export function pointAtOffset(path: SVGPathElement, length: number, offset: number) {
	return path.getPointAtLength(path.getTotalLength() / length * offset);
}

// places an upright label at a point
//
// a <textPath> was used here previously, but SVG orients each glyph to the local tangent of the
// referenced path - since tile patterns are authored in whichever direction happens to be convenient
// (not necessarily "left to right"), that made labels render upside down/mirrored whenever a tile's
// path ran backwards or vertically. placing a plain, unrotated <text> at the point keeps it readable
// regardless of which way the underlying path happens to be drawn.
export function drawLabel(layout: LayoutComponent, point: DOMPoint, color: ColorValue, text: string, anchor: 'start' | 'middle' | 'end' = 'middle') {
	const label = document.createElementNS(layout.canvas.namespaceURI, 'text') as SVGTextElement;
	label.setAttribute('ui-label', '');
	label.setAttribute('x', point.x.toString());
	label.setAttribute('y', point.y.toString());
	label.setAttribute('dy', '-0.3');
	label.setAttribute('text-anchor', anchor);
	label.setAttribute('fill', color.toString());
	label.textContent = text;

	return label;
}

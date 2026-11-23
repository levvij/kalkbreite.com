import { Component } from "@acryps/page";
import { SectionPosition } from "@packtrack/layout";
import { LayoutComponent } from ".";
import { LayoutMarker } from "./marker";
import { ColorValue } from "@acryps/style";
import { drawLabel, drawTrail, pointAtOffset } from "./draw";

// a line between a start and end marker, drawn in a given color, optionally with a label following the path
export class LayoutLine extends Component {
	path: SVGPathElement;
	label: SVGTextElement;

	onClick: () => void;

	start: LayoutMarker;
	end: LayoutMarker;

	constructor(
		protected readonly layout: LayoutComponent,

		public color: ColorValue,
		start: SectionPosition,
		end: SectionPosition,
		public text?: string
	) {
		super();

		this.start = new LayoutMarker(layout, color, start);
		this.end = new LayoutMarker(layout, color, end);

		// clicking either end marker counts as clicking the line itself
		this.start.onClick = this.end.onClick = () => this.onClick?.();
	}

	remove() {
		this.rootNode?.parentElement?.removeChild(this.rootNode);
	}

	render() {
		const { path, length, from, to } = drawTrail(this.layout, this.start.position, this.end.position, this.color);
		this.path = path;

		this.path.onclick = () => {
			this.onClick?.();
			this.layout.onMarkerClick?.(this);
		};

		const group = document.createElementNS(this.layout.canvas.namespaceURI, 'g') as SVGGElement;
		group.setAttribute('ui-line', '');
		group.appendChild(this.path);

		group.appendChild(this.start.rootNode = this.start.render());
		group.appendChild(this.end.rootNode = this.end.render());

		if (this.text) {
			const startPoint = pointAtOffset(this.path, length, from);
			const endPoint = pointAtOffset(this.path, length, to);

			// anchor the label at the start marker, growing towards whichever side the end marker is on
			// so it never reads backwards into empty space on the opposite side
			const anchor = startPoint.x <= endPoint.x ? 'start' : 'end';

			group.appendChild(this.label = drawLabel(this.layout, startPoint, this.color, this.text, anchor));
		}

		return group;
	}

	move(start: SectionPosition, end: SectionPosition) {
		this.start.position = start;
		this.end.position = end;

		this.update();
	}
}

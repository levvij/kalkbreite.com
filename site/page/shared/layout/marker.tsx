import { Component } from "@acryps/page";
import { SectionPosition } from "@packtrack/layout";
import { LayoutComponent } from ".";
import { ColorValue } from "@acryps/style";
import { drawLabel, drawTrail, pointAtOffset } from "./draw";

// a single point on the map, optionally with a label attached
export class LayoutMarker extends Component {
	pointLength = 0.1;

	path: SVGPathElement;
	label: SVGTextElement;

	onClick: () => void;

	constructor(
		protected readonly layout: LayoutComponent,

		public color: ColorValue,
		public position: SectionPosition,
		public text?: string
	) {
		super();
	}

	remove() {
		this.rootNode?.parentElement?.removeChild(this.rootNode);
	}

	render() {
		const scale = this.position.section.length / this.position.section.tileLength;

		let start = this.position;
		let end = this.position;

		// add some length to both ends to make a single point visible
		// advance may extend beyond the rail end, fall back to the position itself
		try {
			start = this.position.advance(-this.pointLength / 2 * scale);
		} catch {}

		try {
			end = this.position.advance(this.pointLength / 2 * scale);
		} catch {}

		const { path, length, from, to } = drawTrail(this.layout, start, end, this.color);
		this.path = path;

		this.path.onclick = () => {
			this.onClick?.();
			this.layout.onMarkerClick?.(this);
		};

		const group = document.createElementNS(this.layout.canvas.namespaceURI, 'g') as SVGGElement;
		group.setAttribute('ui-point', '');
		group.appendChild(this.path);

		if (this.text) {
			group.appendChild(this.label = drawLabel(this.layout, pointAtOffset(this.path, length, (from + to) / 2), this.color, this.text));
		}

		return group;
	}

	move(position: SectionPosition) {
		this.position = position;

		this.update();
	}
}

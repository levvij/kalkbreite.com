import { Component } from "@acryps/page";
import { RailcarModelPreviewModel, RailcarModelService } from "../managed/services";
import { Application } from "..";

export class RailcarModelsPage extends Component {
	static shortcuts = ['models', 'm'];

	models: RailcarModelPreviewModel[];

	async onload() {
		this.models = await new RailcarModelService().getModels();
	}

	breadcrumb = 'Models';
	render(child) {
		if (child) {
			return <ui-railcar-models>
				{child}
			</ui-railcar-models>;
		}

		return <ui-railcar-models>
			<ui-overview>
				<ui-hint>
					Explore the types of railcars running on the layout.
					Sorted by invested value.
				</ui-hint>

				<ui-models>
					{this.models.map(model => this.renderModel(model))}
				</ui-models>
			</ui-overview>
		</ui-railcar-models>;
	}

	renderModel(model: RailcarModelPreviewModel) {
		const preview: HTMLElement = <ui-preview></ui-preview>;

		if (model.lastCaptures) {
			const images = JSON.parse(model.lastCaptures) as string[];
			const next = () => {
				const image = new Image();

				image.onload = () => requestAnimationFrame(() => {
					const previewBoundary = preview.getBoundingClientRect();
					const imageBoundary = image.getBoundingClientRect();

					if (images.length && imageBoundary.right < previewBoundary.right) {
						next();
					}
				});

				image.src = `/capture/${images.shift()}`;
				preview.appendChild(image);
			};

			requestAnimationFrame(() => next());
		}

		return <ui-model>
			<ui-detail>
				{model.name && model.name != model.uicIdentifier && <ui-name>
					{model.name}
				</ui-name>}

				<ui-uic-identifier>
					{model.uicIdentifier}
				</ui-uic-identifier>

				<ui-count>
					{model.count} {model.count == 1 ? 'Railcar' : 'Railcars'}
				</ui-count>
			</ui-detail>

			{preview}
		</ui-model>
	}
}

import { Component } from "@acryps/page";
import { PointPositioner, PowerDistrict, SectionPosition } from "@packtrack/layout";
import { LayoutComponent } from "../shared/layout";
import { LiveLayout } from "../shared/layout/live";
import { legendItemColor } from "./index.style";
import { primaryColor } from "../index.style";
import { CollisionIncidentViewModel, DecouplingIncidentViewModel, DerailingIncidentViewModel, IncidentService, PowerLossIncidentViewModel } from "../managed/services";
import { LayoutLine } from "../shared/layout/line";
import { LayoutTrainListComponent } from "./trains";
import { Incident, incidentColor, positionerColor, trainOccupiedColor } from "./layout.style";
import { ColorValue, hex, hsl, percentage, turn } from "@acryps/style";

export class LayoutPage extends Component {
	static shortcuts = ['layout', 'l'];

	liveLayout = LiveLayout.get();

	renderer = new LayoutComponent();
	trainMarkers = new Map<string, LayoutLine>();

	incidents?: Incident[];
	powerDistricts: Map<PowerDistrict, ColorValue>;

	async onload() {
		await this.liveLayout.ready();

		this.renderTrains();

		this.liveLayout.subscribe(() => this.renderTrains(), this);
	}

	// shows every known train, live if it is currently being tracked, falling back to its last reported position otherwise
	renderTrains() {
		const identifiers = new Set([
			...this.liveLayout.lastKnownPositions.keys(),
			...(this.liveLayout.chain?.trains.map(train => train.identifier) ?? [])
		]);

		for (let identifier of identifiers) {
			const position = this.liveLayout.trainPosition(identifier);

			if (position) {
				this.showTrain(identifier, position.label, position.head, position.tail);
			}
		}
	}

	// shows or moves the marker for a train, identified by its identifier, so trains known from
	// both the last reported position and the live monitor feed share the same marker
	showTrain(identifier: string, label: string, head: SectionPosition, tail: SectionPosition) {
		if (this.trainMarkers.has(identifier)) {
			this.trainMarkers.get(identifier).move(head, tail);
		} else {
			const line = this.renderer.line(trainOccupiedColor, head, tail, label);
			line.onClick = () => this.navigate(`/train/${identifier}`);

			this.trainMarkers.set(identifier, line);
		}
	}

	breadcrumb = 'Layout';
	render(child) {
		if (child) {
			return <ui-layout>
				{child}
			</ui-layout>;
		}

		this.renderer.onSectionClick = position => this.navigate(`section/${position.section.domainName}`);

		for (let district of this.liveLayout.layout.allDistricts) {
			for (let section of district.sections) {
				let offset = 0;

				for (let track of section.tracks) {
					for (let positioner of track.positioners) {
						if (positioner instanceof PointPositioner) {
							this.renderer.mark(positionerColor, positioner.position);
						}
					}
				}
			}
		}

		if (this.incidents) {
			for (let incident of this.incidents) {
				this.renderer.mark(
					incidentColor.get(incident.constructor as any).color,

					new SectionPosition(
						this.renderer.findSection(incident.section),
						incident.position,
						false
					)
				);
			}
		}

		if (this.powerDistricts) {
			for (let district of this.liveLayout.layout.allDistricts) {
				for (let section of district.sections) {
					if (section.powerDistrict) {
						const line = this.renderer.line(
							this.powerDistricts.get(section.powerDistrict) ?? hex('f0f'),
							new SectionPosition(section, 0, false),
							new SectionPosition(section, section.length, false)
						);

						line.onClick = () => this.navigate(`section/${section.domainName}`);
					}
				}
			}
		}

		return <ui-layout>
			<ui-overview>
				<ui-actions>
					<ui-action ui-click={async () => {
						this.incidents = [
							...await new IncidentService().getDecouplingIncidents(),
							...await new IncidentService().getDerailingIncidents(),
							...await new IncidentService().getCollisionIncidents(),
							...await new IncidentService().getPowerLossIncidents()
						];

						this.update();
					}}>
						Show Incidents
					</ui-action>

					<ui-action ui-click={() => {
						this.powerDistricts = new Map<PowerDistrict, ColorValue>();

						for (let district of this.liveLayout.layout.allDistricts) {
							for (let powerDistrict of district.powerDistricts) {
								this.powerDistricts.set(powerDistrict, null);
							}
						}

						for (let powerDistrict of this.powerDistricts.keys()) {
							this.powerDistricts.set(powerDistrict, hsl(
								turn(1 / this.powerDistricts.size * [...this.powerDistricts.keys()].indexOf(powerDistrict)),
								percentage(100),
								percentage(50)
							));
						}

						this.update();
					}}>
						Show Power Districts
					</ui-action>
				</ui-actions>

				{this.renderer}

				<ui-legend>
					<ui-item>
						<ui-color style={legendItemColor.provide('currentColor')}></ui-color>

						<ui-detail>
							<ui-name>
								Track
							</ui-name>

							<ui-description>
								A section of rail.
								Beware that the diagram is not to scale.
							</ui-description>
						</ui-detail>
					</ui-item>

					<ui-item>
						<ui-color style={legendItemColor.provide(primaryColor)}></ui-color>

						<ui-detail>
							<ui-name>
								Highlighted Section
							</ui-name>

							<ui-description>
								Hover over a section to highlight it.
								Click to view more details.
							</ui-description>
						</ui-detail>
					</ui-item>

					<ui-item>
						<ui-color style={legendItemColor.provide(positionerColor)}></ui-color>

						<ui-detail>
							<ui-name>
								Positioner
							</ui-name>

							<ui-description>
								Reports whenever a train runs over it.
								Used to locate trains.
							</ui-description>
						</ui-detail>
					</ui-item>

					{this.incidents && [...incidentColor.entries().map(([type, display]) => <ui-item>
						<ui-color style={legendItemColor.provide(display.color)}></ui-color>

						<ui-detail>
							<ui-name>
								{display.label}
							</ui-name>

							<ui-description>
								{this.incidents.filter(incident => incident.constructor as any == type).length} Reported incidents
							</ui-description>
						</ui-detail>
					</ui-item>)]}

					{this.powerDistricts && [...this.powerDistricts.entries().map(([district, color]) => <ui-item>
						<ui-color style={legendItemColor.provide(color)}></ui-color>

						<ui-detail>
							<ui-name>
								District '{district.name}'
							</ui-name>

							<ui-description>
								Power district
							</ui-description>
						</ui-detail>
					</ui-item>)]}
				</ui-legend>
			</ui-overview>
		</ui-layout>
	}
}

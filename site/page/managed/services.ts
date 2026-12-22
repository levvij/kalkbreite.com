export enum RailcarDirection {
	forward = "forward",
	reverse = "reverse"
}

export enum RailcarActionActivation {
	single = "single",
	toggle = "toggle"
}

export class CaptureViewModel {
	bufferAnchorOffset: number;
	captured: Date;
	corrupted: boolean;
	direction: RailcarDirection;
	id: string;

	private static $build(raw) {
		const item = new CaptureViewModel();
		raw.bufferAnchorOffset === undefined || (item.bufferAnchorOffset = raw.bufferAnchorOffset === null ? null : +raw.bufferAnchorOffset)
		raw.captured === undefined || (item.captured = raw.captured ? new Date(raw.captured) : null)
		raw.corrupted === undefined || (item.corrupted = !!raw.corrupted)
		raw.direction === undefined || (item.direction = raw.direction)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class CaptureSessionViewModel {
	captured: Date;
	corrupted: Date;
	id: string;
	reviewed: Date;

	private static $build(raw) {
		const item = new CaptureSessionViewModel();
		raw.captured === undefined || (item.captured = raw.captured ? new Date(raw.captured) : null)
		raw.corrupted === undefined || (item.corrupted = raw.corrupted ? new Date(raw.corrupted) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.reviewed === undefined || (item.reviewed = raw.reviewed ? new Date(raw.reviewed) : null)
		
		return item;
	}
}

export class CargoLoadSummaryModel {
	owner: CompanySummaryModel;
	railcar: RailcarSummaryModel;
	type: CargoLoadTypeSummarModel;
	color: string;
	id: string;
	identifier: string;
	logoColor: string;
	tag: string;

	private static $build(raw) {
		const item = new CargoLoadSummaryModel();
		raw.owner === undefined || (item.owner = raw.owner ? CompanySummaryModel["$build"](raw.owner) : null)
		raw.railcar === undefined || (item.railcar = raw.railcar ? RailcarSummaryModel["$build"](raw.railcar) : null)
		raw.type === undefined || (item.type = raw.type ? CargoLoadTypeSummarModel["$build"](raw.type) : null)
		raw.color === undefined || (item.color = raw.color === null ? null : `${raw.color}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.identifier === undefined || (item.identifier = raw.identifier === null ? null : `${raw.identifier}`)
		raw.logoColor === undefined || (item.logoColor = raw.logoColor === null ? null : `${raw.logoColor}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class CargoLoadTypeSummarModel {
	fixture: CargoFixtureSummaryModel;
	height: number;
	id: string;
	name: string;
	oversizeHead: number;
	oversizeTail: number;

	private static $build(raw) {
		const item = new CargoLoadTypeSummarModel();
		raw.fixture === undefined || (item.fixture = raw.fixture ? CargoFixtureSummaryModel["$build"](raw.fixture) : null)
		raw.height === undefined || (item.height = raw.height === null ? null : +raw.height)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.oversizeHead === undefined || (item.oversizeHead = raw.oversizeHead === null ? null : +raw.oversizeHead)
		raw.oversizeTail === undefined || (item.oversizeTail = raw.oversizeTail === null ? null : +raw.oversizeTail)
		
		return item;
	}
}

export class CompanySummaryModel {
	iconId: string;
	id: string;
	logoId: string;
	name: string;
	shortname: string;
	tag: string;
	trainPrefix: string;

	private static $build(raw) {
		const item = new CompanySummaryModel();
		raw.iconId === undefined || (item.iconId = raw.iconId === null ? null : `${raw.iconId}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.logoId === undefined || (item.logoId = raw.logoId === null ? null : `${raw.logoId}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.shortname === undefined || (item.shortname = raw.shortname === null ? null : `${raw.shortname}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		raw.trainPrefix === undefined || (item.trainPrefix = raw.trainPrefix === null ? null : `${raw.trainPrefix}`)
		
		return item;
	}
}

export class ArtistSummaryModel {
	id: string;
	logo: string;
	name: string;
	summary: string;
	tag: string;

	private static $build(raw) {
		const item = new ArtistSummaryModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.logo === undefined || (item.logo = raw.logo === null ? null : `${raw.logo}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.summary === undefined || (item.summary = raw.summary === null ? null : `${raw.summary}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class GraffitiSummaryModel {
	artist: ArtistSummaryModel;
	captures: GraffitiCaptureViewModel[];
	painter: ArtistSummaryModel;
	type: GraffitiTypeViewModel;
	direction: RailcarDirection;
	id: string;
	name: string;
	painted: Date;

	private static $build(raw) {
		const item = new GraffitiSummaryModel();
		raw.artist === undefined || (item.artist = raw.artist ? ArtistSummaryModel["$build"](raw.artist) : null)
		raw.captures === undefined || (item.captures = raw.captures ? raw.captures.map(i => GraffitiCaptureViewModel["$build"](i)) : null)
		raw.painter === undefined || (item.painter = raw.painter ? ArtistSummaryModel["$build"](raw.painter) : null)
		raw.type === undefined || (item.type = raw.type ? GraffitiTypeViewModel["$build"](raw.type) : null)
		raw.direction === undefined || (item.direction = raw.direction)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.painted === undefined || (item.painted = raw.painted ? new Date(raw.painted) : null)
		
		return item;
	}
}

export class GraffitiCaptureViewModel {
	height: number;
	id: string;
	left: number;
	sourceId: string;
	top: number;
	width: number;

	private static $build(raw) {
		const item = new GraffitiCaptureViewModel();
		raw.height === undefined || (item.height = raw.height === null ? null : +raw.height)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.left === undefined || (item.left = raw.left === null ? null : +raw.left)
		raw.sourceId === undefined || (item.sourceId = raw.sourceId === null ? null : `${raw.sourceId}`)
		raw.top === undefined || (item.top = raw.top === null ? null : +raw.top)
		raw.width === undefined || (item.width = raw.width === null ? null : +raw.width)
		
		return item;
	}
}

export class GraffitiTypeViewModel {
	id: string;
	name: string;

	private static $build(raw) {
		const item = new GraffitiTypeViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class GraffitiInspirationSummaryModel {
	media: GraffitiInspirationMediaViewModel[];
	paintings: GraffitiSummaryModel[];
	captured: Date;
	id: string;
	name: string;
	origin: string;
	paintingUrge: number;

	private static $build(raw) {
		const item = new GraffitiInspirationSummaryModel();
		raw.media === undefined || (item.media = raw.media ? raw.media.map(i => GraffitiInspirationMediaViewModel["$build"](i)) : null)
		raw.paintings === undefined || (item.paintings = raw.paintings ? raw.paintings.map(i => GraffitiSummaryModel["$build"](i)) : null)
		raw.captured === undefined || (item.captured = raw.captured ? new Date(raw.captured) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.origin === undefined || (item.origin = raw.origin === null ? null : `${raw.origin}`)
		raw.paintingUrge === undefined || (item.paintingUrge = raw.paintingUrge === null ? null : +raw.paintingUrge)
		
		return item;
	}
}

export class GraffitiInspirationMediaViewModel {
	id: string;
	mimeType: string;

	private static $build(raw) {
		const item = new GraffitiInspirationMediaViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.mimeType === undefined || (item.mimeType = raw.mimeType === null ? null : `${raw.mimeType}`)
		
		return item;
	}
}

export class CollisionIncidentViewModel {
	failed: Date;
	id: string;
	position: number;
	section: string;

	private static $build(raw) {
		const item = new CollisionIncidentViewModel();
		raw.failed === undefined || (item.failed = raw.failed ? new Date(raw.failed) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.position === undefined || (item.position = raw.position === null ? null : +raw.position)
		raw.section === undefined || (item.section = raw.section === null ? null : `${raw.section}`)
		
		return item;
	}
}

export class DecouplingIncidentViewModel {
	failed: Date;
	id: string;
	position: number;
	section: string;

	private static $build(raw) {
		const item = new DecouplingIncidentViewModel();
		raw.failed === undefined || (item.failed = raw.failed ? new Date(raw.failed) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.position === undefined || (item.position = raw.position === null ? null : +raw.position)
		raw.section === undefined || (item.section = raw.section === null ? null : `${raw.section}`)
		
		return item;
	}
}

export class DerailingIncidentViewModel {
	failed: Date;
	id: string;
	position: number;
	section: string;

	private static $build(raw) {
		const item = new DerailingIncidentViewModel();
		raw.failed === undefined || (item.failed = raw.failed ? new Date(raw.failed) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.position === undefined || (item.position = raw.position === null ? null : +raw.position)
		raw.section === undefined || (item.section = raw.section === null ? null : `${raw.section}`)
		
		return item;
	}
}

export class PowerLossIncidentViewModel {
	failed: Date;
	id: string;
	position: number;
	section: string;

	private static $build(raw) {
		const item = new PowerLossIncidentViewModel();
		raw.failed === undefined || (item.failed = raw.failed ? new Date(raw.failed) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.position === undefined || (item.position = raw.position === null ? null : +raw.position)
		raw.section === undefined || (item.section = raw.section === null ? null : `${raw.section}`)
		
		return item;
	}
}

export class CameraViewModel {
	id: string;
	name: string;

	private static $build(raw) {
		const item = new CameraViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class MaintenanceSummaryModel {
	completed: Date;
	id: string;
	opened: Date;
	title: string;

	private static $build(raw) {
		const item = new MaintenanceSummaryModel();
		raw.completed === undefined || (item.completed = raw.completed ? new Date(raw.completed) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.opened === undefined || (item.opened = raw.opened ? new Date(raw.opened) : null)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class CargoSlotViewModel {
	fixture: CargoFixtureViewModel;
	baseline: number;
	clearanceHead: number;
	clearanceTail: number;
	direction: RailcarDirection;
	id: string;
	offset: number;

	private static $build(raw) {
		const item = new CargoSlotViewModel();
		raw.fixture === undefined || (item.fixture = raw.fixture ? CargoFixtureViewModel["$build"](raw.fixture) : null)
		raw.baseline === undefined || (item.baseline = raw.baseline === null ? null : +raw.baseline)
		raw.clearanceHead === undefined || (item.clearanceHead = raw.clearanceHead === null ? null : +raw.clearanceHead)
		raw.clearanceTail === undefined || (item.clearanceTail = raw.clearanceTail === null ? null : +raw.clearanceTail)
		raw.direction === undefined || (item.direction = raw.direction)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.offset === undefined || (item.offset = raw.offset === null ? null : +raw.offset)
		
		return item;
	}
}

export class CargoFixtureSummaryModel {
	id: string;
	length: number;
	name: string;

	private static $build(raw) {
		const item = new CargoFixtureSummaryModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.length === undefined || (item.length = raw.length === null ? null : +raw.length)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class CargoLoadTypeViewModel {
	height: number;
	id: string;
	name: string;
	oversizeHead: number;
	oversizeTail: number;

	private static $build(raw) {
		const item = new CargoLoadTypeViewModel();
		raw.height === undefined || (item.height = raw.height === null ? null : +raw.height)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.oversizeHead === undefined || (item.oversizeHead = raw.oversizeHead === null ? null : +raw.oversizeHead)
		raw.oversizeTail === undefined || (item.oversizeTail = raw.oversizeTail === null ? null : +raw.oversizeTail)
		
		return item;
	}
}

export class RailcarModelPreviewModel {
	id: string;
	count: number;
	name: string;
	uicIdentifier: string;
	lastCaptures: string;

	private static $build(raw) {
		const item = new RailcarModelPreviewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.count === undefined || (item.count = raw.count === null ? null : +raw.count)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.uicIdentifier === undefined || (item.uicIdentifier = raw.uicIdentifier === null ? null : `${raw.uicIdentifier}`)
		raw.lastCaptures === undefined || (item.lastCaptures = raw.lastCaptures === null ? null : `${raw.lastCaptures}`)
		
		return item;
	}
}

export class UicIdentifierClassViewModel {
	code: string;
	name: string;

	private static $build(raw) {
		const item = new UicIdentifierClassViewModel();
		raw.code === undefined || (item.code = raw.code === null ? null : `${raw.code}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class UicIdentifierIndexLetterViewModel {
	classFilter: string;
	code: string;
	name: string;
	uicLocaleId: string;

	private static $build(raw) {
		const item = new UicIdentifierIndexLetterViewModel();
		raw.classFilter === undefined || (item.classFilter = raw.classFilter === null ? null : `${raw.classFilter}`)
		raw.code === undefined || (item.code = raw.code === null ? null : `${raw.code}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.uicLocaleId === undefined || (item.uicLocaleId = raw.uicLocaleId === null ? null : `${raw.uicLocaleId}`)
		
		return item;
	}
}

export class UicLocaleViewModel {
	id: string;
	name: string;

	private static $build(raw) {
		const item = new UicLocaleViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class RailcarActionViewModel {
	action: string;
	activation: RailcarActionActivation;
	dccFunctionNumber: number;
	detail: string;
	id: string;
	name: string;
	orderIndex: number;

	private static $build(raw) {
		const item = new RailcarActionViewModel();
		raw.action === undefined || (item.action = raw.action === null ? null : `${raw.action}`)
		raw.activation === undefined || (item.activation = raw.activation)
		raw.dccFunctionNumber === undefined || (item.dccFunctionNumber = raw.dccFunctionNumber === null ? null : +raw.dccFunctionNumber)
		raw.detail === undefined || (item.detail = raw.detail === null ? null : `${raw.detail}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.orderIndex === undefined || (item.orderIndex = raw.orderIndex === null ? null : +raw.orderIndex)
		
		return item;
	}
}

export class RailcarCargoLoadViewModel {
	owner: CompanySummaryModel;
	slot: CargoSlotViewModel;
	type: CargoLoadTypeViewModel;
	color: string;
	id: string;
	identifier: string;
	logoColor: string;
	name: string;

	private static $build(raw) {
		const item = new RailcarCargoLoadViewModel();
		raw.owner === undefined || (item.owner = raw.owner ? CompanySummaryModel["$build"](raw.owner) : null)
		raw.slot === undefined || (item.slot = raw.slot ? CargoSlotViewModel["$build"](raw.slot) : null)
		raw.type === undefined || (item.type = raw.type ? CargoLoadTypeViewModel["$build"](raw.type) : null)
		raw.color === undefined || (item.color = raw.color === null ? null : `${raw.color}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.identifier === undefined || (item.identifier = raw.identifier === null ? null : `${raw.identifier}`)
		raw.logoColor === undefined || (item.logoColor = raw.logoColor === null ? null : `${raw.logoColor}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class CouplerViewModel {
	type: CouplerTypeViewModel;
	id: string;

	private static $build(raw) {
		const item = new CouplerViewModel();
		raw.type === undefined || (item.type = raw.type ? CouplerTypeViewModel["$build"](raw.type) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class CouplerTypeSummaryModel {
	flippable: boolean;
	icon: string;
	id: string;

	private static $build(raw) {
		const item = new CouplerTypeSummaryModel();
		raw.flippable === undefined || (item.flippable = !!raw.flippable)
		raw.icon === undefined || (item.icon = raw.icon === null ? null : `${raw.icon}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class RailcarModelSummaryModel {
	id: string;
	lengthIncludingCouplers: number;
	name: string;
	shortname: string;
	tag: string;

	private static $build(raw) {
		const item = new RailcarModelSummaryModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.lengthIncludingCouplers === undefined || (item.lengthIncludingCouplers = raw.lengthIncludingCouplers === null ? null : +raw.lengthIncludingCouplers)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.shortname === undefined || (item.shortname = raw.shortname === null ? null : `${raw.shortname}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class RailcarModelDrawingSummaryModel {
	id: string;
	name: string;
	source: string;

	private static $build(raw) {
		const item = new RailcarModelDrawingSummaryModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.source === undefined || (item.source = raw.source === null ? null : `${raw.source}`)
		
		return item;
	}
}

export class RailcarSummaryModel {
	model: RailcarModelSummaryModel;
	captures: RailcarSummaryCaptureModel[];
	givenName: string;
	id: string;
	runningNumber: string;
	tag: string;

	private static $build(raw) {
		const item = new RailcarSummaryModel();
		raw.model === undefined || (item.model = raw.model ? RailcarModelSummaryModel["$build"](raw.model) : null)
		raw.captures === undefined || (item.captures = raw.captures ? raw.captures.map(i => RailcarSummaryCaptureModel["$build"](i)) : null)
		raw.givenName === undefined || (item.givenName = raw.givenName === null ? null : `${raw.givenName}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.runningNumber === undefined || (item.runningNumber = raw.runningNumber === null ? null : `${raw.runningNumber}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class RailcarSummaryCaptureModel {
	id: string;

	private static $build(raw) {
		const item = new RailcarSummaryCaptureModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class CaptureRailcarSummaryModel {
	model: RailcarModelSummaryModel;
	givenName: string;
	id: string;
	runningNumber: string;
	tag: string;

	private static $build(raw) {
		const item = new CaptureRailcarSummaryModel();
		raw.model === undefined || (item.model = raw.model ? RailcarModelSummaryModel["$build"](raw.model) : null)
		raw.givenName === undefined || (item.givenName = raw.givenName === null ? null : `${raw.givenName}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.runningNumber === undefined || (item.runningNumber = raw.runningNumber === null ? null : `${raw.runningNumber}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class RailcarComissionViewModel {
	comissioned: Date;
	section: string;

	private static $build(raw) {
		const item = new RailcarComissionViewModel();
		raw.comissioned === undefined || (item.comissioned = raw.comissioned ? new Date(raw.comissioned) : null)
		raw.section === undefined || (item.section = raw.section === null ? null : `${raw.section}`)
		
		return item;
	}
}

export class RailcarWithdrawalViewModel {
	withdrawn: Date;

	private static $build(raw) {
		const item = new RailcarWithdrawalViewModel();
		raw.withdrawn === undefined || (item.withdrawn = raw.withdrawn ? new Date(raw.withdrawn) : null)
		
		return item;
	}
}

export class TractionViewModel {
	acceleration: number;
	dccAddress: number;
	deceleration: number;
	id: string;
	maximumSpeed: number;

	private static $build(raw) {
		const item = new TractionViewModel();
		raw.acceleration === undefined || (item.acceleration = raw.acceleration === null ? null : +raw.acceleration)
		raw.dccAddress === undefined || (item.dccAddress = raw.dccAddress === null ? null : +raw.dccAddress)
		raw.deceleration === undefined || (item.deceleration = raw.deceleration === null ? null : +raw.deceleration)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.maximumSpeed === undefined || (item.maximumSpeed = raw.maximumSpeed === null ? null : +raw.maximumSpeed)
		
		return item;
	}
}

export class SessionViewModel {
	account: AccountViewModel;
	id: string;

	private static $build(raw) {
		const item = new SessionViewModel();
		raw.account === undefined || (item.account = raw.account ? AccountViewModel["$build"](raw.account) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class AccountViewModel {
	id: string;
	name: string;

	private static $build(raw) {
		const item = new AccountViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class StorageContainerSummaryModel {
	id: string;
	name: string;
	tag: string;

	private static $build(raw) {
		const item = new StorageContainerSummaryModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class CouplingViewModel {
	coupled: Date;
	id: string;
	sourceId: string;
	targetId: string;

	private static $build(raw) {
		const item = new CouplingViewModel();
		raw.coupled === undefined || (item.coupled = raw.coupled ? new Date(raw.coupled) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.sourceId === undefined || (item.sourceId = raw.sourceId === null ? null : `${raw.sourceId}`)
		raw.targetId === undefined || (item.targetId = raw.targetId === null ? null : `${raw.targetId}`)
		
		return item;
	}
}

export class TrainLabelViewModel {
	operator: CompanySummaryModel;
	productBrand: TrainProductBrandSummaryModel;
	description: string;
	id: string;
	label: string;
	trainIdentifier: string;

	private static $build(raw) {
		const item = new TrainLabelViewModel();
		raw.operator === undefined || (item.operator = raw.operator ? CompanySummaryModel["$build"](raw.operator) : null)
		raw.productBrand === undefined || (item.productBrand = raw.productBrand ? TrainProductBrandSummaryModel["$build"](raw.productBrand) : null)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.label === undefined || (item.label = raw.label === null ? null : `${raw.label}`)
		raw.trainIdentifier === undefined || (item.trainIdentifier = raw.trainIdentifier === null ? null : `${raw.trainIdentifier}`)
		
		return item;
	}
}

export class TrainHeadPositionViewModel {
	id: string;
	offset: number;
	reversed: boolean;
	section: string;
	trainIdentifier: string;
	updated: Date;

	private static $build(raw) {
		const item = new TrainHeadPositionViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.offset === undefined || (item.offset = raw.offset === null ? null : +raw.offset)
		raw.reversed === undefined || (item.reversed = !!raw.reversed)
		raw.section === undefined || (item.section = raw.section === null ? null : `${raw.section}`)
		raw.trainIdentifier === undefined || (item.trainIdentifier = raw.trainIdentifier === null ? null : `${raw.trainIdentifier}`)
		raw.updated === undefined || (item.updated = raw.updated ? new Date(raw.updated) : null)
		
		return item;
	}
}

export class LastTrainHeadPositionViewModel {
	trainIdentifier: string;
	section: string;
	offset: number;
	reversed: boolean;
	coupledLength: number;
	updated: Date;
	label: string;
	icon: string;

	private static $build(raw) {
		const item = new LastTrainHeadPositionViewModel();
		raw.trainIdentifier === undefined || (item.trainIdentifier = raw.trainIdentifier === null ? null : `${raw.trainIdentifier}`)
		raw.section === undefined || (item.section = raw.section === null ? null : `${raw.section}`)
		raw.offset === undefined || (item.offset = raw.offset === null ? null : +raw.offset)
		raw.reversed === undefined || (item.reversed = !!raw.reversed)
		raw.coupledLength === undefined || (item.coupledLength = raw.coupledLength === null ? null : +raw.coupledLength)
		raw.updated === undefined || (item.updated = raw.updated ? new Date(raw.updated) : null)
		raw.label === undefined || (item.label = raw.label === null ? null : `${raw.label}`)
		raw.icon === undefined || (item.icon = raw.icon === null ? null : `${raw.icon}`)
		
		return item;
	}
}

export class TrainProductBrandSummaryModel {
	icon: string;
	id: string;
	name: string;
	shortName: string;

	private static $build(raw) {
		const item = new TrainProductBrandSummaryModel();
		raw.icon === undefined || (item.icon = raw.icon === null ? null : `${raw.icon}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.shortName === undefined || (item.shortName = raw.shortName === null ? null : `${raw.shortName}`)
		
		return item;
	}
}

export class TrainStateViewModel {
	label: TrainLabelViewModel;
	lastHeadPosition: TrainHeadPositionViewModel;

	private static $build(raw) {
		const item = new TrainStateViewModel();
		raw.label === undefined || (item.label = raw.label ? TrainLabelViewModel["$build"](raw.label) : null)
		raw.lastHeadPosition === undefined || (item.lastHeadPosition = raw.lastHeadPosition ? TrainHeadPositionViewModel["$build"](raw.lastHeadPosition) : null)
		
		return item;
	}
}

export class TrainViewModel {
	identifier: string;
	created: Date;
	changed: Date;
	railcarCount: number;
	coupledLength: number;
	headCouplerType: string;
	tailCouplerType: string;
	section: string;
	offset: number;
	reversed: boolean;
	label: TrainLabelViewModel;

	private static $build(raw) {
		const item = new TrainViewModel();
		raw.identifier === undefined || (item.identifier = raw.identifier === null ? null : `${raw.identifier}`)
		raw.created === undefined || (item.created = raw.created ? new Date(raw.created) : null)
		raw.changed === undefined || (item.changed = raw.changed ? new Date(raw.changed) : null)
		raw.railcarCount === undefined || (item.railcarCount = raw.railcarCount === null ? null : +raw.railcarCount)
		raw.coupledLength === undefined || (item.coupledLength = raw.coupledLength === null ? null : +raw.coupledLength)
		raw.headCouplerType === undefined || (item.headCouplerType = raw.headCouplerType === null ? null : `${raw.headCouplerType}`)
		raw.tailCouplerType === undefined || (item.tailCouplerType = raw.tailCouplerType === null ? null : `${raw.tailCouplerType}`)
		raw.section === undefined || (item.section = raw.section === null ? null : `${raw.section}`)
		raw.offset === undefined || (item.offset = raw.offset === null ? null : +raw.offset)
		raw.reversed === undefined || (item.reversed = !!raw.reversed)
		raw.label === undefined || (item.label = raw.label ? TrainLabelViewModel["$build"](raw.label) : null)
		
		return item;
	}
}

export class CompanyViewModel {
	manufacturedRailcars: RailcarSummaryModel[];
	operatedRailcars: RailcarSummaryModel[];
	ownedRailcars: RailcarSummaryModel[];
	parent: CompanySummaryModel;
	description: string;
	iconId: string;
	id: string;
	logoId: string;
	name: string;
	shortname: string;
	tag: string;
	trainPrefix: string;

	private static $build(raw) {
		const item = new CompanyViewModel();
		raw.manufacturedRailcars === undefined || (item.manufacturedRailcars = raw.manufacturedRailcars ? raw.manufacturedRailcars.map(i => RailcarSummaryModel["$build"](i)) : null)
		raw.operatedRailcars === undefined || (item.operatedRailcars = raw.operatedRailcars ? raw.operatedRailcars.map(i => RailcarSummaryModel["$build"](i)) : null)
		raw.ownedRailcars === undefined || (item.ownedRailcars = raw.ownedRailcars ? raw.ownedRailcars.map(i => RailcarSummaryModel["$build"](i)) : null)
		raw.parent === undefined || (item.parent = raw.parent ? CompanySummaryModel["$build"](raw.parent) : null)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.iconId === undefined || (item.iconId = raw.iconId === null ? null : `${raw.iconId}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.logoId === undefined || (item.logoId = raw.logoId === null ? null : `${raw.logoId}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.shortname === undefined || (item.shortname = raw.shortname === null ? null : `${raw.shortname}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		raw.trainPrefix === undefined || (item.trainPrefix = raw.trainPrefix === null ? null : `${raw.trainPrefix}`)
		
		return item;
	}
}

export class ArtistViewModel {
	graffitis: GraffitiSummaryModel[];
	description: string;
	id: string;
	logo: string;
	name: string;
	origin: string;
	summary: string;
	tag: string;

	private static $build(raw) {
		const item = new ArtistViewModel();
		raw.graffitis === undefined || (item.graffitis = raw.graffitis ? raw.graffitis.map(i => GraffitiSummaryModel["$build"](i)) : null)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.logo === undefined || (item.logo = raw.logo === null ? null : `${raw.logo}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.origin === undefined || (item.origin = raw.origin === null ? null : `${raw.origin}`)
		raw.summary === undefined || (item.summary = raw.summary === null ? null : `${raw.summary}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class GraffitiViewModel {
	artist: ArtistSummaryModel;
	captures: GraffitiCaptureViewModel[];
	graffitiInspiration: GraffitiInspirationSummaryModel;
	painter: ArtistSummaryModel;
	railcar: GraffitiRailcarViewModel;
	type: GraffitiTypeViewModel;
	description: string;
	direction: RailcarDirection;
	id: string;
	name: string;
	painted: Date;

	private static $build(raw) {
		const item = new GraffitiViewModel();
		raw.artist === undefined || (item.artist = raw.artist ? ArtistSummaryModel["$build"](raw.artist) : null)
		raw.captures === undefined || (item.captures = raw.captures ? raw.captures.map(i => GraffitiCaptureViewModel["$build"](i)) : null)
		raw.graffitiInspiration === undefined || (item.graffitiInspiration = raw.graffitiInspiration ? GraffitiInspirationSummaryModel["$build"](raw.graffitiInspiration) : null)
		raw.painter === undefined || (item.painter = raw.painter ? ArtistSummaryModel["$build"](raw.painter) : null)
		raw.railcar === undefined || (item.railcar = raw.railcar ? GraffitiRailcarViewModel["$build"](raw.railcar) : null)
		raw.type === undefined || (item.type = raw.type ? GraffitiTypeViewModel["$build"](raw.type) : null)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.direction === undefined || (item.direction = raw.direction)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.painted === undefined || (item.painted = raw.painted ? new Date(raw.painted) : null)
		
		return item;
	}
}

export class GraffitiInspirationViewModel {
	artist: ArtistSummaryModel;
	media: GraffitiInspirationMediaViewModel[];
	paintings: GraffitiSummaryModel[];
	captured: Date;
	description: string;
	id: string;
	name: string;
	origin: string;
	paintingEffort: number;
	paintingUrge: number;

	private static $build(raw) {
		const item = new GraffitiInspirationViewModel();
		raw.artist === undefined || (item.artist = raw.artist ? ArtistSummaryModel["$build"](raw.artist) : null)
		raw.media === undefined || (item.media = raw.media ? raw.media.map(i => GraffitiInspirationMediaViewModel["$build"](i)) : null)
		raw.paintings === undefined || (item.paintings = raw.paintings ? raw.paintings.map(i => GraffitiSummaryModel["$build"](i)) : null)
		raw.captured === undefined || (item.captured = raw.captured ? new Date(raw.captured) : null)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.origin === undefined || (item.origin = raw.origin === null ? null : `${raw.origin}`)
		raw.paintingEffort === undefined || (item.paintingEffort = raw.paintingEffort === null ? null : +raw.paintingEffort)
		raw.paintingUrge === undefined || (item.paintingUrge = raw.paintingUrge === null ? null : +raw.paintingUrge)
		
		return item;
	}
}

export class MaintenanceViewModel {
	railcar: RailcarSummaryModel;
	completed: Date;
	cost: number;
	description: string;
	id: string;
	issue: string;
	opened: Date;
	title: string;

	private static $build(raw) {
		const item = new MaintenanceViewModel();
		raw.railcar === undefined || (item.railcar = raw.railcar ? RailcarSummaryModel["$build"](raw.railcar) : null)
		raw.completed === undefined || (item.completed = raw.completed ? new Date(raw.completed) : null)
		raw.cost === undefined || (item.cost = raw.cost === null ? null : +raw.cost)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.issue === undefined || (item.issue = raw.issue === null ? null : `${raw.issue}`)
		raw.opened === undefined || (item.opened = raw.opened ? new Date(raw.opened) : null)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class CargoFixtureViewModel {
	loadTypes: CargoLoadTypeViewModel[];
	id: string;
	length: number;
	name: string;

	private static $build(raw) {
		const item = new CargoFixtureViewModel();
		raw.loadTypes === undefined || (item.loadTypes = raw.loadTypes ? raw.loadTypes.map(i => CargoLoadTypeViewModel["$build"](i)) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.length === undefined || (item.length = raw.length === null ? null : +raw.length)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class CouplerTypeViewModel {
	flippable: boolean;
	icon: string;
	id: string;
	name: string;

	private static $build(raw) {
		const item = new CouplerTypeViewModel();
		raw.flippable === undefined || (item.flippable = !!raw.flippable)
		raw.icon === undefined || (item.icon = raw.icon === null ? null : `${raw.icon}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class RailcarModelViewModel {
	cargoSlots: CargoSlotViewModel[];
	drawings: RailcarModelSummaryModel[];
	uicLocale: UicLocaleViewModel;
	id: string;
	lengthIncludingBuffers: number;
	lengthIncludingCouplers: number;
	name: string;
	shortname: string;
	summary: string;
	tag: string;
	uicIdentifier: string;

	private static $build(raw) {
		const item = new RailcarModelViewModel();
		raw.cargoSlots === undefined || (item.cargoSlots = raw.cargoSlots ? raw.cargoSlots.map(i => CargoSlotViewModel["$build"](i)) : null)
		raw.drawings === undefined || (item.drawings = raw.drawings ? raw.drawings.map(i => RailcarModelSummaryModel["$build"](i)) : null)
		raw.uicLocale === undefined || (item.uicLocale = raw.uicLocale ? UicLocaleViewModel["$build"](raw.uicLocale) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.lengthIncludingBuffers === undefined || (item.lengthIncludingBuffers = raw.lengthIncludingBuffers === null ? null : +raw.lengthIncludingBuffers)
		raw.lengthIncludingCouplers === undefined || (item.lengthIncludingCouplers = raw.lengthIncludingCouplers === null ? null : +raw.lengthIncludingCouplers)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.shortname === undefined || (item.shortname = raw.shortname === null ? null : `${raw.shortname}`)
		raw.summary === undefined || (item.summary = raw.summary === null ? null : `${raw.summary}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		raw.uicIdentifier === undefined || (item.uicIdentifier = raw.uicIdentifier === null ? null : `${raw.uicIdentifier}`)
		
		return item;
	}
}

export class CaptureRailcarViewModel {
	railcar: CaptureRailcarSummaryModel;
	bufferAnchorOffset: number;
	captured: Date;
	corrupted: boolean;
	direction: RailcarDirection;
	id: string;

	private static $build(raw) {
		const item = new CaptureRailcarViewModel();
		raw.railcar === undefined || (item.railcar = raw.railcar ? CaptureRailcarSummaryModel["$build"](raw.railcar) : null)
		raw.bufferAnchorOffset === undefined || (item.bufferAnchorOffset = raw.bufferAnchorOffset === null ? null : +raw.bufferAnchorOffset)
		raw.captured === undefined || (item.captured = raw.captured ? new Date(raw.captured) : null)
		raw.corrupted === undefined || (item.corrupted = !!raw.corrupted)
		raw.direction === undefined || (item.direction = raw.direction)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class GraffitiRailcarViewModel {
	model: RailcarModelSummaryModel;
	captures: RailcarSummaryCaptureModel[];
	graffitis: GraffitiSummaryModel[];
	givenName: string;
	id: string;
	runningNumber: string;
	tag: string;

	private static $build(raw) {
		const item = new GraffitiRailcarViewModel();
		raw.model === undefined || (item.model = raw.model ? RailcarModelSummaryModel["$build"](raw.model) : null)
		raw.captures === undefined || (item.captures = raw.captures ? raw.captures.map(i => RailcarSummaryCaptureModel["$build"](i)) : null)
		raw.graffitis === undefined || (item.graffitis = raw.graffitis ? raw.graffitis.map(i => GraffitiSummaryModel["$build"](i)) : null)
		raw.givenName === undefined || (item.givenName = raw.givenName === null ? null : `${raw.givenName}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.runningNumber === undefined || (item.runningNumber = raw.runningNumber === null ? null : `${raw.runningNumber}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class RailcarViewModel {
	headCoupler: CouplerViewModel;
	manufacturer: CompanySummaryModel;
	model: RailcarModelViewModel;
	operator: CompanySummaryModel;
	owner: CompanySummaryModel;
	actions: RailcarActionViewModel[];
	captures: CaptureViewModel[];
	cargoLoads: RailcarCargoLoadViewModel[];
	comissions: RailcarComissionViewModel[];
	graffitis: GraffitiSummaryModel[];
	maintenanceJobs: MaintenanceSummaryModel[];
	tractionActors: TractionViewModel[];
	withdrawals: RailcarWithdrawalViewModel[];
	storageContainer: StorageContainerSummaryModel;
	tailCoupler: CouplerViewModel;
	aquired: Date;
	givenName: string;
	id: string;
	note: string;
	runningNumber: string;
	tag: string;

	private static $build(raw) {
		const item = new RailcarViewModel();
		raw.headCoupler === undefined || (item.headCoupler = raw.headCoupler ? CouplerViewModel["$build"](raw.headCoupler) : null)
		raw.manufacturer === undefined || (item.manufacturer = raw.manufacturer ? CompanySummaryModel["$build"](raw.manufacturer) : null)
		raw.model === undefined || (item.model = raw.model ? RailcarModelViewModel["$build"](raw.model) : null)
		raw.operator === undefined || (item.operator = raw.operator ? CompanySummaryModel["$build"](raw.operator) : null)
		raw.owner === undefined || (item.owner = raw.owner ? CompanySummaryModel["$build"](raw.owner) : null)
		raw.actions === undefined || (item.actions = raw.actions ? raw.actions.map(i => RailcarActionViewModel["$build"](i)) : null)
		raw.captures === undefined || (item.captures = raw.captures ? raw.captures.map(i => CaptureViewModel["$build"](i)) : null)
		raw.cargoLoads === undefined || (item.cargoLoads = raw.cargoLoads ? raw.cargoLoads.map(i => RailcarCargoLoadViewModel["$build"](i)) : null)
		raw.comissions === undefined || (item.comissions = raw.comissions ? raw.comissions.map(i => RailcarComissionViewModel["$build"](i)) : null)
		raw.graffitis === undefined || (item.graffitis = raw.graffitis ? raw.graffitis.map(i => GraffitiSummaryModel["$build"](i)) : null)
		raw.maintenanceJobs === undefined || (item.maintenanceJobs = raw.maintenanceJobs ? raw.maintenanceJobs.map(i => MaintenanceSummaryModel["$build"](i)) : null)
		raw.tractionActors === undefined || (item.tractionActors = raw.tractionActors ? raw.tractionActors.map(i => TractionViewModel["$build"](i)) : null)
		raw.withdrawals === undefined || (item.withdrawals = raw.withdrawals ? raw.withdrawals.map(i => RailcarWithdrawalViewModel["$build"](i)) : null)
		raw.storageContainer === undefined || (item.storageContainer = raw.storageContainer ? StorageContainerSummaryModel["$build"](raw.storageContainer) : null)
		raw.tailCoupler === undefined || (item.tailCoupler = raw.tailCoupler ? CouplerViewModel["$build"](raw.tailCoupler) : null)
		raw.aquired === undefined || (item.aquired = raw.aquired ? new Date(raw.aquired) : null)
		raw.givenName === undefined || (item.givenName = raw.givenName === null ? null : `${raw.givenName}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.note === undefined || (item.note = raw.note === null ? null : `${raw.note}`)
		raw.runningNumber === undefined || (item.runningNumber = raw.runningNumber === null ? null : `${raw.runningNumber}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class StorageContainerViewModel {
	railcars: RailcarSummaryModel[];
	id: string;
	name: string;
	tag: string;

	private static $build(raw) {
		const item = new StorageContainerViewModel();
		raw.railcars === undefined || (item.railcars = raw.railcars ? raw.railcars.map(i => RailcarSummaryModel["$build"](i)) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class TrainProductBrandViewModel {
	description: string;
	icon: string;
	iconNegative: string;
	id: string;
	name: string;
	shortName: string;
	summary: string;

	private static $build(raw) {
		const item = new TrainProductBrandViewModel();
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.icon === undefined || (item.icon = raw.icon === null ? null : `${raw.icon}`)
		raw.iconNegative === undefined || (item.iconNegative = raw.iconNegative === null ? null : `${raw.iconNegative}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.shortName === undefined || (item.shortName = raw.shortName === null ? null : `${raw.shortName}`)
		raw.summary === undefined || (item.summary = raw.summary === null ? null : `${raw.summary}`)
		
		return item;
	}
}

export class TrainRailcarUnitViewModel {
	model: RailcarModelSummaryModel;
	operator: CompanySummaryModel;
	owner: CompanySummaryModel;
	captures: RailcarSummaryCaptureModel[];
	storageContainer: StorageContainerSummaryModel;
	givenName: string;
	id: string;
	runningNumber: string;
	tag: string;

	private static $build(raw) {
		const item = new TrainRailcarUnitViewModel();
		raw.model === undefined || (item.model = raw.model ? RailcarModelSummaryModel["$build"](raw.model) : null)
		raw.operator === undefined || (item.operator = raw.operator ? CompanySummaryModel["$build"](raw.operator) : null)
		raw.owner === undefined || (item.owner = raw.owner ? CompanySummaryModel["$build"](raw.owner) : null)
		raw.captures === undefined || (item.captures = raw.captures ? raw.captures.map(i => RailcarSummaryCaptureModel["$build"](i)) : null)
		raw.storageContainer === undefined || (item.storageContainer = raw.storageContainer ? StorageContainerSummaryModel["$build"](raw.storageContainer) : null)
		raw.givenName === undefined || (item.givenName = raw.givenName === null ? null : `${raw.givenName}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.runningNumber === undefined || (item.runningNumber = raw.runningNumber === null ? null : `${raw.runningNumber}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class Service {
	static baseUrl = "";

	static toURL(request) {
		return `${this.baseUrl}${request}`;
	}
	
	static stringify(object) {
		if (Array.isArray(object)) {
			return '[' + object.map(item => this.stringify(item)).join(',') + ']';
		}
	
		return JSON.stringify(object, (key, value) => {
			if (value instanceof Date) {
				return value.toISOString();
			}
			
			if (value === null) {
				return null;
			}
			
			if (typeof value === 'object' && key !== '') {
				if (value && 'id' in value) {
					return {
						id: value.id
					};
				}
			
				return undefined;
			}
			
			return value;
		});
	}
}

export class CaptureService {
	async listFreshCaptures(): Promise<Array<CaptureSessionViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("F3cHQxbmlvMXk2czprNHd0cTJ0ZTJsaH"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CaptureSessionViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async listCaptures(): Promise<Array<CaptureSessionViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("hjdGFicWlvY2licHZ2emUxc2YyeTBsaW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CaptureSessionViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async markCorrupted(sessionId: string): Promise<void> {
		const $data = new FormData();
		$data.append("N3bHBjZnN6NXczemVkZjlzcmJlMmN3Zn", Service.stringify(sessionId))

		return await fetch(Service.toURL("d4NnhwZnRlcDx6MTppdzh4ZnF1a2FtNn"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async markReviewed(sessionId: string): Promise<void> {
		const $data = new FormData();
		$data.append("t5bjpudDI4bjkyMmtoc2JtazlxM2dscj", Service.stringify(sessionId))

		return await fetch(Service.toURL("A4eHQ0b2N3eDhmdDYxbGE1dmdlMWxndz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async assign(sessionId: string, offset: number, railcarId: string, side: RailcarDirection): Promise<void> {
		const $data = new FormData();
		$data.append("lhNWdqcGcwMXNpcndmMDk0OWBpejZkNH", Service.stringify(sessionId))
		$data.append("U3djI3YTBocnBhdnpuZjJzb29kN3Ywej", Service.stringify(offset))
		$data.append("EwcHRrOTFrMXZueGg1amo5aXtqcGVuaT", Service.stringify(railcarId))
		$data.append("I2aHd4czlvbDMxZHpocjRyN2F5N2Fuc3", Service.stringify(side))

		return await fetch(Service.toURL("Y4N2RreH9lb3Rma2Y0Nzk2ejliZ3s0dW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}
}

export class CargoService {
	async getLoads(): Promise<Array<CargoLoadSummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("R2MzlsZHJ0dzh4a3VodGtycTZxeGJicT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CargoLoadSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class CompanyService {
	async get(tag: string): Promise<CompanyViewModel> {
		const $data = new FormData();
		$data.append("p3ZXR5aTF5cjJtMjlxd2BvamozNDRmMm", Service.stringify(tag))

		return await fetch(Service.toURL("UwcGBkdXY5NjVteXZ3NmF1bXZlMjcxM2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : CompanyViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async list(): Promise<Array<CompanySummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("gzZGd3aWZ1ZTE5ZDZudTA0dDc5dWZ5Z3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CompanySummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class GraffitiService {
	async getGraffiti(id: string): Promise<GraffitiViewModel> {
		const $data = new FormData();
		$data.append("M2d2xyaXJydHNjcGh4bW14dXM5dGU2NH", Service.stringify(id))

		return await fetch(Service.toURL("luZHczemxzMjVweHloYmg2MWIxdnhxaD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : GraffitiViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getArtist(tag: string): Promise<ArtistViewModel> {
		const $data = new FormData();
		$data.append("c4dDRvd2cwaGEzYWc1dHF3Z2BvensyNT", Service.stringify(tag))

		return await fetch(Service.toURL("FqYnJwcDw5NmFybzY5ajIyamFheHZodm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : ArtistViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getArtists(): Promise<Array<ArtistViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("Q1eDA2YTg2dWFwMzhtY2FwOWR3cDNobX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ArtistViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getFeaturedArtists(): Promise<Array<ArtistSummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("l3ZTkybzZzbGNtNX5laWBraWo1cG9qNm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ArtistSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getGraffitis(): Promise<Array<GraffitiSummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("U2N2UyeTc3Z3l1a2o2ZG1tdmYzNmk3cG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : GraffitiSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getSourceCaptures(id: string): Promise<Array<CaptureViewModel>> {
		const $data = new FormData();
		$data.append("1kemNjbGd5YXdxMHkyc2t6eHo3emNyeW", Service.stringify(id))

		return await fetch(Service.toURL("lnejh3dXVsb2BiYTp4bDI2aHRqYWdpdX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CaptureViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getTypes(): Promise<Array<GraffitiTypeViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("VzNzA2emFmaWRheTQzemhpeXR0bWJ2dX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : GraffitiTypeViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getInspirations(): Promise<Array<GraffitiInspirationSummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("szdzxrd3hzc29xa3NiYzU2ZWV3ajgyMz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : GraffitiInspirationSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getInspiration(id: string): Promise<GraffitiInspirationViewModel> {
		const $data = new FormData();
		$data.append("BwbTU5aXIxd2pkOXR6MmhrdWU4MzA1N2", Service.stringify(id))

		return await fetch(Service.toURL("ppeXJ4cmhqOHd1amE2a29mYmR4NTIxbm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : GraffitiInspirationViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async createInspiration(data: Blob, mimeType: string, parentId: string): Promise<string> {
		const $data = new FormData();
		$data.append("M1Z2BpanZmbWFxczY5NzkzcnEyZntman", data)
		$data.append("50Z2VhcjVrZGRraHNud2JpN25uaDBrOH", Service.stringify(mimeType))
		$data.append("c0YWx1NmR0Zmk0cGZ6MjdlcntuanNpeG", Service.stringify(parentId))

		return await fetch(Service.toURL("RyMHVxb3NtNTVmaXBlMWlrYTg0ZnM3eT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async saveInpiration(inspirationViewModel: GraffitiInspirationViewModel, artistId: string): Promise<void> {
		const $data = new FormData();
		$data.append("Bva2dleTlxNjtmZWIxbHJiY3J4c3Zya3", Service.stringify(inspirationViewModel))
		$data.append("54cDh2MH96a2hjbGJqYnFlYTF1MXJhej", Service.stringify(artistId))

		return await fetch(Service.toURL("40ZnAwbjJ3N3Fqc3U1ejR4Y3ZuNTI0bD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async assignInspiration(graffitiId: string, inspirationId: string): Promise<void> {
		const $data = new FormData();
		$data.append("ZjeG1teHc1aWdkdGpoY2Nnb3JkMTFoam", Service.stringify(graffitiId))
		$data.append("VlbWEwa3Z3b2N5dTJ6anB5aTtla2gzeT", Service.stringify(inspirationId))

		return await fetch(Service.toURL("1xY2o2eDpkczZqbDV5aGhpdHd1a2ltZX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async register(railcarId: string, name: string, description: string, typeId: string, painted: Date, side: string, artistId: string): Promise<string> {
		const $data = new FormData();
		$data.append("hqNGlzN3A1aXRleTU4dnF5bWtrMDM5eT", Service.stringify(railcarId))
		$data.append("M4ZTZnb3NhbWI0OGNtdWY3YmJxbGh5OD", Service.stringify(name))
		$data.append("NsN3kxbX5saWVya3dyeWdjYTU3dmNsdj", Service.stringify(description))
		$data.append("VsMXdleXQ5NWE2YmZvZTFlOTlxaXVoaW", Service.stringify(typeId))
		$data.append("dmNmE5dm9ta3c4NmgyZmw4NnllZTFpaT", Service.stringify(painted))
		$data.append("Z2bTc0MWJ5OWJjZWpsbjszdXk1aXhmZn", Service.stringify(side))
		$data.append("RuYjZhM2J3aWQ5NXU4YmVhamY5ZnUyOT", Service.stringify(artistId))

		return await fetch(Service.toURL("dsZWVqY3M1cHFiZTU1c2VscWdxZWJ4dz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async assign(graffitiId: string, captureModel: GraffitiCaptureViewModel): Promise<void> {
		const $data = new FormData();
		$data.append("hiZHpkejpldXlraD1xOGZ1dnB2MWV4eG", Service.stringify(graffitiId))
		$data.append("9ianV0d2QxZ2QzM2p4NmMyaGE2ZGZzdm", Service.stringify(captureModel))

		return await fetch(Service.toURL("JsMnZhdDB2aDQxNnZqNmZoeTBoejd2MT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}
}

export class IncidentService {
	async reportDecoupling(section: string, position: number, couplerId: string, failed: Date): Promise<void> {
		const $data = new FormData();
		$data.append("Nyc2xqNmNkOWd0MXx3N3F2MDdoM3RjMm", Service.stringify(section))
		$data.append("l5cGM0Y3EwOXd6bHp5cGpkM2I4anZ1ZH", Service.stringify(position))
		$data.append("xoMD12dnh3Nj9waTFkb3dmY3c4aDQ5bX", Service.stringify(couplerId))
		$data.append("k5ejIyejNzb2FsYTB2Y3JrMWk1djR2OG", Service.stringify(failed))

		return await fetch(Service.toURL("R1aXd5ZGF4MjB1OXR4dGJ0cDc5czZucX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async reportDerailing(section: string, position: number, railcarId: string, failed: Date): Promise<void> {
		const $data = new FormData();
		$data.append("5yN2Y5ajEwZ3J1OGdyeGRqY2RxcWVuZH", Service.stringify(section))
		$data.append("J1aWYyYmo5bGA0bGhhbWgzOGljamRnNW", Service.stringify(position))
		$data.append("g4Mmo3ej50dj9maXM0bjM3Y2R5c2NncG", Service.stringify(railcarId))
		$data.append("VkZXp2anw4dDE1eDFnd2l4YjVpN3ViNW", Service.stringify(failed))

		return await fetch(Service.toURL("03eXFoeXkydXhmeHNvcGMyeWZ3d3Vya2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async reportCollision(section: string, position: number, sourceId: string, targetId: string, failed: Date): Promise<void> {
		const $data = new FormData();
		$data.append("h0bWVncHJuNGBiZWU0dn90cnRhN2BvYj", Service.stringify(section))
		$data.append("k5aXtraGNqbnFiMWdqYmlybTNvOGJkej", Service.stringify(position))
		$data.append("JrZWUya2RxYzZ4aGluZXNlNWMwMmFhZG", Service.stringify(sourceId))
		$data.append("dzOGVpc201OTcxaXMxbHYwb2E5OGd2dj", Service.stringify(targetId))
		$data.append("8yaj92c3dhc2RnbmRicTZwd3hhNXp3ZX", Service.stringify(failed))

		return await fetch(Service.toURL("F1NmB5aWdyeWl0cWB4aGU2MjhqazZvcD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async reportPowerLoss(section: string, position: number, railcarId: string, failed: Date): Promise<void> {
		const $data = new FormData();
		$data.append("IyZnV5bWdzemM2bnQyZms1cmRuanQ2cm", Service.stringify(section))
		$data.append("pkYn80Mn41dWhtY2dhcD1yNmNmOGZ6bT", Service.stringify(position))
		$data.append("JoZmdjcDpqbGh2bHF5aHNyMnN1NHs4dW", Service.stringify(railcarId))
		$data.append("M3dDRiaXdkODZzNnx5eXh2emM3a3Y3a3", Service.stringify(failed))

		return await fetch(Service.toURL("djc3lyazI3ZWJoNXxxd2N1cTQxOHVlcX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async getDecouplingIncidents(): Promise<Array<DecouplingIncidentViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("FyazExd35hdm92enRyNXo4OGZ3dTU5bj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : DecouplingIncidentViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getDerailingIncidents(): Promise<Array<DerailingIncidentViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("N6cDB0eD5tNTlmeXJraWV0bTowNWBxZG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : DerailingIncidentViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getCollisionIncidents(): Promise<Array<CollisionIncidentViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("hucHdtd2Rta2lyeGR4OHd6NWpqNXEyc2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CollisionIncidentViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getPowerLossIncidents(): Promise<Array<PowerLossIncidentViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("Jyb31yMnNpcjYxdGI1bDNjbD1tcjtxZ2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : PowerLossIncidentViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class LiveService {
	async getCameras(): Promise<Array<CameraViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("k4MWQ1aWc4aWE5ZTFkazMwNn53NnQzNj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CameraViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class MaintenanceService {
	async get(id: string): Promise<MaintenanceViewModel> {
		const $data = new FormData();
		$data.append("1ubzlvbjFiMGZveDVveWV6cXUya2pzZT", Service.stringify(id))

		return await fetch(Service.toURL("5xMzJuNGJ3ZDdsOT9hOHYxM3oweml1bj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : MaintenanceViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async open(railcarId: string): Promise<string> {
		const $data = new FormData();
		$data.append("NraXFwYWcyamRiaWlhNWgxM3FoZWU0Mj", Service.stringify(railcarId))

		return await fetch(Service.toURL("Zlcm42OWVwcmQ5en5oZHIwcDl0cmVzZz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async save(viewModel: MaintenanceViewModel): Promise<void> {
		const $data = new FormData();
		$data.append("hycjg0cHFmeWN4NWphenF6ejNkOGh2aH", Service.stringify(viewModel))

		return await fetch(Service.toURL("hxbWd2dT42aDZycjs5djB6ZmdraGtlbn"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async complete(id: string): Promise<void> {
		const $data = new FormData();
		$data.append("04bDZ0N3lveGp5Y2JvYWI5b2A0cTh6ZX", Service.stringify(id))

		return await fetch(Service.toURL("Jyd2V1N2pzZzIzYmRzcDp2Z256a2U4d2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}
}

export class RailcarModelService {
	async getModels(): Promise<Array<RailcarModelPreviewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("Rhd3g0b2h0MWRmYWdoemI4ejdvazppZj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : RailcarModelPreviewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getModel(tag: string): Promise<RailcarModelViewModel> {
		const $data = new FormData();
		$data.append("1wbmJxdmkzanZsbzV4YWEwa34ydDs2c2", Service.stringify(tag))

		return await fetch(Service.toURL("cxZGJtaGBzY3t5bntiZmVmdzZ5bDYxbD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : RailcarModelViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async list(): Promise<Array<RailcarModelSummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("RiNGo2MHxtc2RkZXs3ZTB2b3hxc3txbm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : RailcarModelSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getRailcars(modelId: string): Promise<Array<RailcarSummaryModel>> {
		const $data = new FormData();
		$data.append("Y2aWNtZjIxNHxlcj1jYTk1Y39iM2VpM2", Service.stringify(modelId))

		return await fetch(Service.toURL("g1c2NhNjNvM3BlODw2NzN3dnJpcmdtMW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : RailcarSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getUicClasses(): Promise<Array<UicIdentifierClassViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("pnZW16NWRreHdmb2hpdWl5YWdodzM4NW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : UicIdentifierClassViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getUicIndexLetters(localeId: string): Promise<Array<UicIdentifierIndexLetterViewModel>> {
		const $data = new FormData();
		$data.append("NhdXE0dzR5dTJ0Z21xZDg0djQ5OGJieH", Service.stringify(localeId))

		return await fetch(Service.toURL("dlb3JtcmNyYTJzeGAyMGJhemR2NGo5cD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : UicIdentifierIndexLetterViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class RailcarService {
	async list(): Promise<Array<RailcarSummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("F5MWVheDdpemBtMHpic2k0NTdiZWhkYz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : RailcarSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async get(tag: string): Promise<RailcarViewModel> {
		const $data = new FormData();
		$data.append("J6ZnUwOHpxNDN2eHlpdjlvcjBtZXRtaH", Service.stringify(tag))

		return await fetch(Service.toURL("B1ZzhiazNlMDNrYXVzNGZwanA1dGlod2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : RailcarViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async register(tag: string, name: string, runningNumber: string, aquired: Date, price: number, modelId: string, manufactuerId: string, ownerId: string, operatorId: string, headCouplerId: string, tailCouplerId: string): Promise<void> {
		const $data = new FormData();
		$data.append("dsaTJpcm9nOWhkazEycGZxcGJzcGZ2bW", Service.stringify(tag))
		$data.append("h0bHNxc2tvbWN1ZnE4bj1vYj4xNWV6Zm", Service.stringify(name))
		$data.append("ltdzpmYWoyaWxhOX9lbG0yNDJsODhran", Service.stringify(runningNumber))
		$data.append("FnYzhvNTJxMGIzYnRmampmMWQwOWhmZD", Service.stringify(aquired))
		$data.append("llM2AycmI2eGVzeTpsZWVhaGF2M3Vmbm", Service.stringify(price))
		$data.append("RqcmlwaGl3bmZrYjI0M2ZqcDV6ZXZiem", Service.stringify(modelId))
		$data.append("RhbH9yZmhsMWh5dm1mcTU4emB4amlveD", Service.stringify(manufactuerId))
		$data.append("1pc3ZudXVic3V2dDhka2R2MzA0enNpM2", Service.stringify(ownerId))
		$data.append("NibXhucHYxaWBwc3NsNmZpdHk0ZnUzOT", Service.stringify(operatorId))
		$data.append("dodmAwZzVyMmBkanZsOXdtNnZ2d3hnZn", Service.stringify(headCouplerId))
		$data.append("ZjaXR2MDU5ZjU3ZmluY29wczVhcjRreX", Service.stringify(tailCouplerId))

		return await fetch(Service.toURL("V5OHNoNWZxb2J0bTVhcGxtdWI5aTt4OT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async getCouplerTypes(): Promise<Array<CouplerTypeViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("t4M2k4bGNuY2RmNHRodHA4cDphOHVjNz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CouplerTypeViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getLatestCaptures(): Promise<Array<CaptureRailcarViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("ZqemR4cDtobm4yaTo4MG0zbHY2bzduaX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CaptureRailcarViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async setAnchor(captureId: string, offset: number): Promise<void> {
		const $data = new FormData();
		$data.append("JieHJpcHhvaTJ6bHMzMHJtY3F1bnl4MT", Service.stringify(captureId))
		$data.append("x0MWg5aTlsZ2hlNDFsdzJicGBsdnp1Nm", Service.stringify(offset))

		return await fetch(Service.toURL("M4a3A2amg4emIxeD5jNjFycTRmYXQxcD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async withdraw(railcarId: string): Promise<void> {
		const $data = new FormData();
		$data.append("04eGxqNmljejBza2FhaWkwdHxsOHdnen", Service.stringify(railcarId))

		return await fetch(Service.toURL("xyOWBjaG92dX42YWAzYWE0bzt6Ynw0aD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async comission(railcarId: string, sectionName: string, offset: number, reversed: boolean): Promise<string> {
		const $data = new FormData();
		$data.append("95Yjp2N39naXg2cWg0MjY0MnkwZGh4ZG", Service.stringify(railcarId))
		$data.append("ZuM2wyMm5sazlraDFvdnJ3dTdxdWRhZm", Service.stringify(sectionName))
		$data.append("RzODgwZ3JkZ3VlNn5zM2A1cGB2MXVudD", Service.stringify(offset))
		$data.append("14eDF4bztvbGI5anwwdmBmMzVtOGl1eW", Service.stringify(reversed))

		return await fetch(Service.toURL("oxYjU3enQ1Yzl2NzRubWhuNHttbH9qY3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class SearchService {
	async search(query: string): Promise<string> {
		const $data = new FormData();
		$data.append("hkc2Zmd3hydHN6cHV1b3NxY3A1d2Fic2", Service.stringify(query))

		return await fetch(Service.toURL("81ZWxic3hxN2hvb2BmN3d6MX41ZTFrMH"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class SessionService {
	async getSession(): Promise<SessionViewModel> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("NhbXltY3IxcnBmNWM2eDpoZ2Joc3FpaX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : SessionViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async login(mail: string, password: string): Promise<SessionViewModel> {
		const $data = new FormData();
		$data.append("R4a2VuMGZ0MmlnNmkyZGdxZDFwMWBjbz", Service.stringify(mail))
		$data.append("JoOGpqNGkyMTV6OTVxeWZpZDI2NnA3MG", Service.stringify(password))

		return await fetch(Service.toURL("p5bTdkd2J2OGNnaXxicmt5amdpZXExcW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : SessionViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class StorageService {
	async getContainer(tag: string): Promise<StorageContainerViewModel> {
		const $data = new FormData();
		$data.append("FpNz1jaHk2emZvY2Z4dDdvOGZ2Zml4eD", Service.stringify(tag))

		return await fetch(Service.toURL("g2eDZmZWdoZjN3YWV5M2k0a2FocWFod2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : StorageContainerViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class TrainService {
	async uncoupleAfter(railcarId: string): Promise<void> {
		const $data = new FormData();
		$data.append("RmYjhpMnhrcXRhY2E4M2M1YjVpcGF2aG", Service.stringify(railcarId))

		return await fetch(Service.toURL("dpZGNpcXprMWV5aDVpb3BsaDU1Z2FreW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async couple(sourceTrainIdentifier: string, sourceAnchor: string, targetTrainIdentifier: string, targetAnchor: string): Promise<void> {
		const $data = new FormData();
		$data.append("ZxMGU5Mnlpd2BlZzo4eXFycXJ1OWpjcD", Service.stringify(sourceTrainIdentifier))
		$data.append("IzZ2lqNmZ3eWZqaXhnMnlwczVwNGg3OW", Service.stringify(sourceAnchor))
		$data.append("ZmMzUydGRjZXVxbXd0Z2F6dHF3cTI4Mz", Service.stringify(targetTrainIdentifier))
		$data.append("hwcDV2bTo5aWZlaDlxNTU2ZmVhMjEyZT", Service.stringify(targetAnchor))

		return await fetch(Service.toURL("p1ZGExaDh2ZzlibTUxamFteTVwcDZtMz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async getTrains(): Promise<Array<TrainViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("FpZXZtYWR5eGRiZzlqMDhyYXRra3M5b2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : TrainViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getCoupleableTrains(identifier: string, end: string): Promise<Array<TrainViewModel>> {
		const $data = new FormData();
		$data.append("IzOXl5ajMwdjFzdXxmcWNlanhwbDhtdz", Service.stringify(identifier))
		$data.append("xoN2VxMmEyamQ2cHc3cGZzNnVjdD45bT", Service.stringify(end))

		return await fetch(Service.toURL("V2a2BkdWdoeWlkeWF1bndueDZkengwbX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : TrainViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getTrain(identifier: string): Promise<TrainViewModel> {
		const $data = new FormData();
		$data.append("A4MGIyc2MyazNpcm91MjZ1ZjM3bmRmN3", Service.stringify(identifier))

		return await fetch(Service.toURL("Y4ZWFhZHZjOWFqdmlpNnBvdHNzZn56dW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : TrainViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getTrainRailcars(identifier: string): Promise<Array<TrainRailcarUnitViewModel>> {
		const $data = new FormData();
		$data.append("t2ZXNzdnU2bTRlZHl5OTJjZ3ZhcTAzeW", Service.stringify(identifier))

		return await fetch(Service.toURL("M5a2Nzdz5oMHl2eDM1dWVjM3dnaWprcW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : TrainRailcarUnitViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getRailcarTrain(railcarId: string): Promise<TrainViewModel> {
		const $data = new FormData();
		$data.append("h6bmlpbjRhMDh4d2YxcDppaDtlc3MwZG", Service.stringify(railcarId))

		return await fetch(Service.toURL("hvc3V6ZXVydDV3Z2dvMGsxMXZ5NjFqbm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : TrainViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getLastTrainPositions(): Promise<Array<LastTrainHeadPositionViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("J6eDNvcXZncDFrbDh1Zn54Nzs2cHdjMW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : LastTrainHeadPositionViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getProductBrands(): Promise<Array<TrainProductBrandSummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("RiNWJ3Zzd1Z35ncnh6d2lzY39laDtjZ2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : TrainProductBrandSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getActiveLabels(): Promise<Array<TrainLabelViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("VzeGo0azRsYWE1M2Nybm9tN2hiZ3Rlbj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : TrainLabelViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getLabel(identifier: string): Promise<TrainLabelViewModel> {
		const $data = new FormData();
		$data.append("03ZGMyNWF5eXE5MGoxOHFidT5taGo1MG", Service.stringify(identifier))

		return await fetch(Service.toURL("M0MHVoOWR1Z2VoYnVpdj8wZXJ3dTFpd3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : TrainLabelViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async assignLabel(identifier: string, name: string, description: string, productBrandId: string, operatorId: string): Promise<TrainLabelViewModel> {
		const $data = new FormData();
		$data.append("14MnFtejM2NGhrOWRiczVsYnluaGJjYX", Service.stringify(identifier))
		$data.append("lkMXRlZ2Q5a2FubHUyOXFpcHtoZWE5bj", Service.stringify(name))
		$data.append("JtMGJ6N38zNXVxYjJoNWF0aHR2N316Ym", Service.stringify(description))
		$data.append("xnZXp4M2QwamQ5dnFqdGU3djU4d2YycD", Service.stringify(productBrandId))
		$data.append("5nZGRudzU1cnAzMHl5aHtwdGVqYmk2aG", Service.stringify(operatorId))

		return await fetch(Service.toURL("FtZjlpcWBtYXQ0ZzI0emlkdnAxcWZ0cX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : TrainLabelViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}
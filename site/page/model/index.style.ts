import { alignSelf, borderBottom, child, display, flexDirection, flexGrow, flexShrink, fontSize, fontWeight, height, justifySelf, lastOfType, marginBlock, marginBottom, marginInline, marginTop, not, overflow, paddingBlock, paddingInline, percentage, px, rem, width } from "@acryps/style";
import { railcarModelStyle } from "./model/index.style";
import { pageSeparationColor, pageSpacing } from "../index.style";
import { boxed } from "../shared/boxed";
import { monospacedFont } from "../assets/font";

export const railcarModelsStyle = () => child('ui-railcar-models') (
	boxed(),

	paddingInline(pageSpacing),
	marginBlock(pageSpacing),

	railcarModelStyle(),

	child('ui-overview') (
		display('block'),

		child('ui-hint') (
			display('block'),
			marginBottom(pageSpacing)
		),

		child('ui-models') (
			display('block'),
			overflow('hidden'),

			marginInline(pageSpacing.invert()),

			child('ui-model') (
				display('flex'),
				height(rem(6)),
				paddingBlock(pageSpacing.divide(2)),

				not([lastOfType()]) (
					borderBottom(px(1), 'solid', pageSeparationColor)
				),

				child('ui-detail') (
					display('flex'),
					flexDirection('column'),

					width(rem(6)),
					flexShrink(0),

					paddingInline(pageSpacing),

					child('ui-name') (
						display('block'),
						marginBottom(rem(0.25)),

						fontWeight('bold')
					),

					child('ui-uic-identifier') (
						display('block'),

						monospacedFont
					),

					child('ui-count') (
						marginTop('auto'),

						fontSize(rem(0.75))
					)
				),

				child('ui-preview') (
					display('flex'),
					flexGrow(1),

					child('img') (
						height(percentage(100))
					)
				)
			)
		)
	)
)

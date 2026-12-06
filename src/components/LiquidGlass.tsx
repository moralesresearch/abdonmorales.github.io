import { Glass } from 'glisse';

interface Props {
	/** `regular` frosts what is behind it; `clear` lets it show through, bent at the rim. */
	variant?: 'regular' | 'clear';
	/** Optional colour that tints the glass. */
	tint?: string;
	/** Extra class names for the layer. */
	className?: string;
}

/**
 * A Liquid Glass layer from glisse (https://glisse.kelvinzhang.com) that sits
 * behind its parent's content. The parent keeps its own markup and its
 * existing frosted look; once this island hydrates, global.css swaps that
 * look for the glass (see the `.has-liquid-glass` rules).
 */
export default function LiquidGlass({ variant = 'regular', tint, className }: Props) {
	return (
		<Glass
			aria-hidden="true"
			data-theme="dark"
			variant={variant}
			tint={tint}
			className={['liquid-glass-layer', className].filter(Boolean).join(' ')}
		/>
	);
}

import { Glass } from 'glisse';

interface Props {
	/** `clear` (the default) lets what is behind show through, bent at the rim; `regular` frosts it. */
	variant?: 'regular' | 'clear';
	/** Optional colour that tints the glass. */
	tint?: string;
	/** Lights up and flexes under the pointer, like a button's glass. */
	interactive?: boolean;
	/** Extra class names for the layer. */
	className?: string;
}

/**
 * A Liquid Glass layer from glisse (https://glisse.kelvinzhang.com) that sits
 * behind its parent's content. The parent keeps its own markup and its
 * existing look until then; once this island hydrates, global.css swaps that
 * look for the glass (see the `.has-liquid-glass` rules).
 */
export default function LiquidGlass({ variant = 'clear', tint, interactive = false, className }: Props) {
	return (
		<Glass
			aria-hidden="true"
			data-theme="dark"
			variant={variant}
			tint={tint}
			interactive={interactive}
			className={['liquid-glass-layer', className].filter(Boolean).join(' ')}
		/>
	);
}

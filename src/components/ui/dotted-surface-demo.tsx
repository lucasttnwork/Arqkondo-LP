import { DottedSurface } from "./dotted-surface";
import { cn } from '@/lib/utils';

/**
 * Demonstração do componente DottedSurface
 * 
 * Este componente cria uma animação de partículas em wave usando Three.js
 * Ideal para backgrounds de seções, criando um efeito visual elegante e moderno
 */
export default function DottedSurfaceDemo() {
 return (
		<div className="relative w-full h-screen">
			<DottedSurface />
			
			<div className="absolute inset-0 flex items-center justify-center">
				<div
					aria-hidden="true"
					className={cn(
						'pointer-events-none absolute -top-10 left-1/2 size-full -translate-x-1/2 rounded-full',
						'bg-[radial-gradient(ellipse_at_center,--theme(--color-foreground/.1),transparent_50%)]',
						'blur-[30px]',
					)}
				/>
				<h1 className="font-mono text-4xl font-semibold">Dotted Surface</h1>
			</div>
		</div>
	);
}


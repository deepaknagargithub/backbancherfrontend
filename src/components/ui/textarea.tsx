import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
	return (
		<textarea
			data-slot='textarea'
			className={cn(
				"border-secondary placeholder:text-muted-foreground focus-visible:border-ring-gray-300 focus-visible:ring-secondary/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[1px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm resize-none overflow-y-auto max-h-[200px]",
				className,
			)}
			onInput={(e) => {
				const target = e.target as HTMLTextAreaElement;
				target.style.height = "auto";
				target.style.height = `${Math.min(target.scrollHeight, 200)}px`;
			}}
			{...props}
		/>
	);
}

export { Textarea };

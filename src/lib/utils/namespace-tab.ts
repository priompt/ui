export type NamespaceTab = 'code' | 'history' | 'branches' | 'settings';

/**
 * Which namespace tab a pathname belongs to. Only the segment directly after
 * `/<namespace>/` decides, so a folder, prompt or namespace named e.g.
 * `settings` or `settings-team` never lights up the wrong tab.
 */
export function namespaceTab(pathname: string): NamespaceTab {
	const segment = pathname.split('/').filter(Boolean)[1];
	switch (segment) {
		case 'commits':
		case 'commit':
			return 'history';
		case 'branches':
		case 'compare':
			return 'branches';
		case 'settings':
			return 'settings';
		default:
			return 'code';
	}
}

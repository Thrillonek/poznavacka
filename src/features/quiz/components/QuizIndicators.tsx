import { Icon } from '@iconify/react';
import clsx from 'clsx';
import { useSettingsStore } from 'src/data';
import { useQuizSettingsStore } from '../data/stores';

export default function QuizIndicators() {
	const settings = useSettingsStore((state) => state.settings);
	const updateSettings = useSettingsStore((state) => state.updateSettings);
	const toggleSettingsVisible = useQuizSettingsStore((state) => state.toggleVisibility);

	return (
		<div className='relative flex justify-between items-center gap-8 bg-base px-4 py-2 rounded-lg text-muted'>
			<button onClick={() => updateSettings('quiz', 'random', !settings.quiz.random)} className={clsx('z-10 place-items-center grid bg-light-hover rounded-lg h-10 aspect-square', settings.quiz.random && 'text-accent bg-accent-muted')}>
				<Icon icon='fa7-solid:random' className='text-xl' />
			</button>
			<button onClick={() => toggleSettingsVisible(true)} className={clsx('z-10 place-items-center grid bg-light-hover px-4 rounded-lg h-10 text-nowrap')}>
				{settings.quiz.min} - {settings.quiz.max}
			</button>
			<button onClick={() => updateSettings('quiz', 'devMode', !settings.quiz.devMode)} className={clsx('z-10 place-items-center grid bg-light-hover rounded-lg h-10 aspect-square', settings.quiz.devMode && 'text-accent bg-accent-muted')}>
				<Icon icon='mdi:code-braces' className='text-xl' />
			</button>
		</div>
	);
}

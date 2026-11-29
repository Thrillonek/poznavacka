import { keyframes } from '@mui/material';
import clsx from 'clsx';
import RangeInput from 'src/components/form/RangeInput';
import SelectionInput from 'src/components/form/SelectionInput';
import { useSettingsStore } from 'src/data';
import { accents, themes } from 'src/data/themes';

function ColorPickerSettings() {
	const settings = useSettingsStore((store) => store.settings);
	const updateSettings = useSettingsStore((store) => store.updateSettings);

	return (
		<>
			<div className='settings-section'>
				<h3>Motivy</h3>
				{Object.keys(themes).map((key, idx) => {
					const typeSafeKey = key as keyof typeof themes;
					return <SelectionInput key={idx} title={themes[typeSafeKey].title} active={settings.colorPicker.preset === typeSafeKey} type='radio' onSelect={() => updateSettings('colorPicker', 'preset', typeSafeKey)} />;
				})}
			</div>
			<div className='settings-section'>
				<h3>Vlastní motiv</h3>
				<SelectionInput title={'Zapnout'} active={settings.colorPicker.preset === 'custom'} type='radio' onSelect={() => updateSettings('colorPicker', 'preset', 'custom')} />
				{settings.colorPicker.preset === 'custom' && (
					<>
						<h4 className='pl-2 text-muted'>Sytost</h4>
						<RangeInput value={settings.colorPicker.chroma} size={100} setValue={(newValue) => updateSettings('colorPicker', 'chroma', newValue)} tooltipText={`${settings.colorPicker.chroma}%`} containerStyle={{ background: `linear-gradient(to right, oklch(0.22 0 0), oklch(0.5 .1 ${settings.colorPicker.hue}))` }} />
						<h4 className='pl-2 text-muted'>Odstín</h4>
						<RangeInput value={settings.colorPicker.hue} size={360} setValue={(newValue) => updateSettings('colorPicker', 'hue', newValue)} tooltipText={''} containerStyle={{ background: 'linear-gradient(90deg in oklch longer hue, oklch(0.35 0.075 0), oklch(0.35 0.075 0))' }} />
					</>
				)}
			</div>
			<div className='settings-section'>
				<h3>Hlavní barva</h3>
				<div className='flex flex-wrap gap-2'>
					{Object.entries(accents).map(([name, color], idx) => (
						<button onClick={() => updateSettings('colorPicker', 'accent', name)} key={idx} className={clsx('bg-base-hover w-fit font-medium btn', settings.colorPicker.accent === name && 'outline-2 outline-white/50')}>
							<div style={{ backgroundColor: color }} className='rounded w-5 aspect-square'></div>
							<span>{name}</span>
						</button>
					))}
				</div>
			</div>
		</>
	);
}

export default ColorPickerSettings;

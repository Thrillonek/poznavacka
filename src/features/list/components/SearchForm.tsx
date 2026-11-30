import { Icon } from '@iconify/react';
import type { MouseEvent } from 'react';
import { type FormEvent, useEffect, useRef } from 'react';
import { useAddEventListener } from 'src/hooks';
import '../assets/_SearchForm.scss';
import { useListSearchStore, useSelectedFileStore } from '../data/stores';
import { scrollListToItem } from '../utils/scrollListToItem';
import { searchItem } from '../utils/searchItem';
import SearchFormResults from './SearchFormResults';

function SearchForm() {
	const searchInput = useListSearchStore((store) => store.searchInput);
	const setSearchInput = useListSearchStore((store) => store.setSearchInput);
	const isSearchInputFocused = useListSearchStore((store) => store.isSearchInputFocused);
	const setIsSearchInputFocused = useListSearchStore((store) => store.setIsSearchInputFocused);
	const setSelectedFile = useSelectedFileStore((store) => store.setSelectedFile);

	const inputRef = useRef<HTMLInputElement>(null);

	function submitForm(e: FormEvent) {
		const searchedItem = searchItem(e) as string;
		scrollListToItem(searchedItem);
		setIsSearchInputFocused(false);
		setSelectedFile(searchedItem);
	}

	useEffect(() => {
		if (isSearchInputFocused) {
			inputRef.current!.focus();
		} else {
			if (window.innerWidth < 768) {
				setSearchInput('');
			}
		}
	}, [isSearchInputFocused]);

	useAddEventListener('mousedown', (e: MouseEvent) => {
		if (!['list-search-container', 'search-form-results'].some((item) => document.getElementById(item)?.contains(e.target as HTMLElement))) setIsSearchInputFocused(false);
	});

	function deleteInput(e: MouseEvent) {
		e.preventDefault();
		setSearchInput('');
		inputRef.current!.focus();
	}

	return (
		<>
			<button onClick={() => setIsSearchInputFocused(true)} className='md:hidden! search-form-open search-icon'>
				<Icon icon='mdi:magnify' />
			</button>
			<div data-visible={isSearchInputFocused} id='list-search-container' className='search-form-container'>
				<form tabIndex={0} onSubmit={submitForm} className='search-form'>
					<button onClick={() => inputRef.current?.focus()} className='search-icon'>
						<Icon icon='mdi:magnify' />
					</button>
					<button type='button' onClick={() => setIsSearchInputFocused(false)} className='search-form-close search-icon'>
						<Icon icon='mdi:close' />
					</button>
					<input onFocus={() => setIsSearchInputFocused(true)} ref={inputRef} placeholder='Hledat' onChange={(e) => setSearchInput(e.target.value)} value={searchInput} type='text' className='search-input' />
					<button data-hidden={!searchInput} onClick={deleteInput} className='search-icon'>
						<Icon icon='mdi:close' />
					</button>
				</form>
				<SearchFormResults />
			</div>
		</>
	);
}

export default SearchForm;

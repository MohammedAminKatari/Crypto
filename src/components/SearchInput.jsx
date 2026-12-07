import { useId, useState } from 'react'
import useTranslation from '../i18n/useTranslation.js'

export default function SearchInput({
  className,
  label,
  placeholder,
  value,
  onChange,
  onSelect,
  suggestions,
  icon,
  clearLabel,
}) {
  const t = useTranslation()
  const listId = useId()
  const [isFocused, setIsFocused] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const query = value.trim().toLowerCase()
  const filteredSuggestions = suggestions
    .filter((suggestion) => {
      const searchableText = [
        suggestion.label,
        suggestion.value,
        suggestion.description,
        suggestion.searchTerms,
      ].filter(Boolean).join(' ').toLowerCase()

      return !query || searchableText.includes(query)
    })
    .slice(0, 6)

  function selectSuggestion(suggestion) {
    onChange(suggestion.value)
    onSelect?.(suggestion)
    setIsFocused(false)
    setActiveIndex(-1)
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown' && filteredSuggestions.length > 0) {
      event.preventDefault()
      setIsFocused(true)
      setActiveIndex((current) => Math.min(current + 1, filteredSuggestions.length - 1))
    } else if (event.key === 'ArrowUp' && filteredSuggestions.length > 0) {
      event.preventDefault()
      setActiveIndex((current) => Math.max(current - 1, 0))
    } else if (event.key === 'Enter' && filteredSuggestions[activeIndex]) {
      event.preventDefault()
      selectSuggestion(filteredSuggestions[activeIndex])
    } else if (event.key === 'Escape') {
      setIsFocused(false)
      setActiveIndex(-1)
    }
  }

  return (
    <div className={`search-autocomplete ${className || ''}`}>
      {icon}
      <input
        type="search"
        role="combobox"
        aria-label={t(label)}
        aria-autocomplete="list"
        aria-expanded={isFocused}
        aria-controls={isFocused ? listId : undefined}
        aria-activedescendant={activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined}
        autoComplete="off"
        placeholder={t(placeholder)}
        value={value}
        onChange={(event) => {
          onChange(event.target.value)
          setActiveIndex(-1)
        }}
        onFocus={() => setIsFocused(true)}
        onBlur={() => {
          setIsFocused(false)
          setActiveIndex(-1)
        }}
        onKeyDown={handleKeyDown}
      />
      {value && (
        <button
          type="button"
          className="search-clear"
          aria-label={t(clearLabel)}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            onChange('')
            setActiveIndex(-1)
          }}
        >
          ×
        </button>
      )}
      {isFocused && (
        <div className="search-suggestions">
          <p className="search-suggestions-heading">{t('Suggestions')}</p>
          {filteredSuggestions.length > 0 ? (
            <div className="search-suggestions-list" id={listId} role="listbox" aria-label={`${label} suggestions`}>
              {filteredSuggestions.map((suggestion, index) => (
                <button
                  type="button"
                  className="search-suggestion"
                  id={`${listId}-option-${index}`}
                  key={`${suggestion.value}-${suggestion.description}`}
                  role="option"
                  aria-selected={activeIndex === index}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => selectSuggestion(suggestion)}
                >
                  <span>{t(suggestion.label)}</span>
                  {suggestion.description && <small>{t(suggestion.description)}</small>}
                </button>
              ))}
            </div>
          ) : (
            <p className="search-suggestions-empty">{t('No suggestions match. Your search still filters the results.')}</p>
          )}
        </div>
      )}
    </div>
  )
}

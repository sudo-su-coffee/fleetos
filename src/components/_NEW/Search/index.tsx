import { useState, ChangeEvent, useCallback, useMemo, memo, useEffect } from 'react';
import { TextField, InputAdornment, IconButton, CircularProgress } from '@mui/material';
import SearchIcon from './SearchIcon';
import CloseIcon from '@mui/icons-material/Close';

type SearchBarSize = 'small' | 'medium' | 'large' | 'fullwidth';

interface Props {
  onChange?: (query: string) => void;
  placeholder?: string;
  onFocus?: () => void;
  debounceDelay?: number;
  size?: SearchBarSize;
  isLoading?: boolean;
  error?: string;
  disabled?: boolean;
  value?: string;
  handleKeyPress: (query: string) => void
}

const SearchBar = memo(
  ({
    onChange,
    placeholder,
    onFocus,
    debounceDelay = 800,
    size = 'medium',
    isLoading = false,
    error,
    disabled = false,
    value: externalValue = '',
    handleKeyPress,
  }: Props): JSX.Element => {
    const [query, setQuery] = useState<string>(externalValue);
    const [timer, setTimer] = useState<NodeJS.Timeout | null>(null);

    useEffect(() => {
      setQuery(externalValue);
    }, [externalValue]);

    useEffect(() => {
      return () => {
        if (timer) {
          clearTimeout(timer);
        }
      };
    }, [timer]);

    const handleDebounce = useCallback(
      (event: ChangeEvent<HTMLInputElement>): void => {
        const newQuery: string = event.target.value;
        setQuery(newQuery);

        if (timer) {
          clearTimeout(timer);
        }

        const newTimer: NodeJS.Timeout = setTimeout(() => {
          onChange?.(newQuery.trim());
        }, debounceDelay);

        setTimer(newTimer);
      },
      [timer, onChange, debounceDelay],
    );

    const handleClear = useCallback((): void => {
      setQuery('');
      onChange?.('');
    }, [onChange]);

    const handleKeyDown = useCallback(
      (event: React.KeyboardEvent<HTMLInputElement>): void => {
        if (event.key === 'Enter') {
          event.preventDefault();
          handleKeyPress?.(query);
        }
      },
      [handleKeyPress, query]
    );

    const sizeStyles = useMemo(
      () => ({
        small: { maxWidth: '300px', padding: '8px 12px' },
        medium: { maxWidth: '422px', padding: '12px 16px' },
        large: { maxWidth: '600px', padding: '16px 20px' },
        fullwidth: {width:'100%', padding: '16px 20px'}
      }),
      [],
    );

    const styles = useMemo(
      () => ({
        borderRadius: '6px',
        ...sizeStyles[size],
        backgroundColor: disabled ? '#F5F5F5' : '#FFFFFF',
        border: error ? '1px solid #FF4444' : '1px solid #DFE4EA',
        fontSize: '14px',
        fontWeight: 400,
        color: '#4C4C4CD9',
        '& .MuiOutlinedInput-root': {
          borderRadius: '6px',
          '& fieldset': { border: 'none' },
          '&:hover fieldset': { border: 'none' },
          paddingRight: '0px',
          '& .MuiOutlinedInput-input': {
            padding: 0,
            outline: 'none',
          },
        },
      }),
      [size, disabled, error, sizeStyles],
    );

    return (
      <>
        <TextField
          variant="outlined"
          placeholder={placeholder || 'Search...'}
          fullWidth
          value={query}
          onChange={handleDebounce}
          onFocus={onFocus}
          disabled={disabled}
          error={!!error}
          sx={styles}
          onKeyDown={handleKeyDown}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                {isLoading ? (
                  <CircularProgress size={20} />
                ) : query ? (
                  <IconButton onClick={handleClear} size="small">
                    <CloseIcon fontSize="small" />
                  </IconButton>
                ) : (
                  <SearchIcon />
                )}
              </InputAdornment>
            ),
          }}
        />
        {error && <div style={{ color: '#FF4444', fontSize: '12px', marginTop: '4px' }}>{error}</div>}
      </>
    );
  },
);

SearchBar.displayName = 'SearchBar';

export default SearchBar;

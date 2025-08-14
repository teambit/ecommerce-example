import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { TextInput } from '@shop-online/design.inputs.text-input';
import classNames from 'classnames';
import styles from './header-search-input.module.scss';

export type HeaderSearchInputProps = {
  /**
   * Default search query
   */
  defaultQuery?: string;
  /**
   * Placeholder text for the search input
   */
  placeholder?: string;
  /**
   * Button text for the search button
   */
  buttonText?: string;
  /**
   * CSS class for the component
   */
  className?: string;
  /**
   * Inline styles for the component
   */
  style?: React.CSSProperties;
};

export function HeaderSearchInput({
  defaultQuery = '',
  placeholder = 'Search products...',
  buttonText = 'Search',
  className,
  style
}: HeaderSearchInputProps) {
  const [query, setQuery] = useState(defaultQuery);
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?query=${encodeURIComponent(query)}`);
    }
  };

  return (
    <form 
      className={classNames(styles.container, className)} 
      style={style} 
      onSubmit={handleSubmit}
    >
      <TextInput
        value={query}
        onChange={setQuery}
        placeholder={placeholder}
        className={styles.input}
      />
    </form>
  );
}
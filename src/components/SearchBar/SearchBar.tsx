import React, { useRef } from 'react'
import {
    Form,
    InputGroup,
  } from "@themesberg/react-bootstrap";
  import {
    FaSearch,
  } from "react-icons/fa";
  import { useGATracking } from '../../hooks/useGATracking';
const SearchBar = (props : any) => {
    const { trackSearch, trackFormField } = useGATracking();
    const hasTrackedFocus = useRef(false);
    
    const handleChange = (e: any) => props.handleChange(e.target.value);
    const handleKeyPress = (e: any) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (e.target.value) {
            trackSearch(e.target.value, props.trackingName || 'search-bar', { 
              placeholder: props.placeholder 
            });
          }
        }
      };
    
    const handleFocus = () => {
      if (!hasTrackedFocus.current) {
        trackFormField(props.trackingName || 'search-input', 'search', 'focus', {
          placeholder: props.placeholder
        });
        hasTrackedFocus.current = true;
      }
    };
    return (
        <div className={`d-flex align-items-center  ${props.className}`}>
            <Form className="navbar-search" onChange={handleChange} onKeyPress={props.handleKeyPress}>
                <Form.Group id="topbarSearch">
                    <InputGroup className={`input-group-merge search-bar`}>
                        <InputGroup.Text>
                            <FaSearch />
                        </InputGroup.Text>
                        <Form.Control
              type="text"
              placeholder={props.placeholder}
              onKeyPress={handleKeyPress}
              onFocus={handleFocus}
            />
                    </InputGroup>
                </Form.Group>
            </Form>
        </div>
    )
}
export default SearchBar
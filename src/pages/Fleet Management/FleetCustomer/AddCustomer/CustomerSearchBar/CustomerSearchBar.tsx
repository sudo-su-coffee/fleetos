import React from 'react'
import {
    Form,
    InputGroup,
} from "@themesberg/react-bootstrap";
import {
    FaSearch,
} from "react-icons/fa";
const CustomerSearchBar = (props: any) => {

    const handleChange = (e: any) => props.handleChange(e.target.value);


    return (
        <div className={`d-flex align-items-center mb-3`}>
            <Form className="navbar-search" onChange={handleChange} onKeyPress={props.handleKeyPress} >
                <Form.Group id="topbarSearch">
                    <InputGroup className={`input-group-merge search-bar`}>

                        <Form.Control type="text" placeholder={props.placeholder} />
                        <InputGroup.Text>
                            <FaSearch />
                        </InputGroup.Text>
                    </InputGroup>

                </Form.Group>
            </Form>
        </div>
    )
}

export default CustomerSearchBar
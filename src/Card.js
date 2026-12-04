import React from 'react';

const Card = (props) => {
    const { id, name, email } = props;
    return (
        <div className="tc bg-light-green dib pa3 ma2 shadow-3">
            <img alt="robots" src={`https://robohash.org/${id}?size=200x200`} />
            <h1>{name}</h1>
            <p>{email}</p>
        </div>
    )
}

export default Card;
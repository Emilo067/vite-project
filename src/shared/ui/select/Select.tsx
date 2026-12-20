import React, {type FC, type SelectHTMLAttributes} from 'react';

type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;

export const Select: FC<SelectProps> = (props) => {
    return (
        <select {...props}/>
    );
};
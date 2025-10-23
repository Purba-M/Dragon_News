import React, { use } from 'react';
import { NavLink } from 'react-router-dom';
const categoriespromise=fetch('/categories.json').then(res=>res.json())
const Categories = () => {
    const categories=use(categoriespromise)
    return (
        <div>
            <h2 className='font-bold'>All Categories</h2>
            <div className='grid gid-cols-1 mt-5 gap-3 font-semibold text-accent'>
                {
                    categories.map(category=><NavLink key={category.id} className='btn bg-base-100 border-0 hover:bg-base-200' to={`/category/${category.id}`}>{category.name}</NavLink>)
                }
            </div>
        </div>
    );
};

export default Categories;
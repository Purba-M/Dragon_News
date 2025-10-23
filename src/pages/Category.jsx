import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import NewsCard from '../component/NewsCard';

const Category = () => {
    const {id}=useParams()
    const data=useLoaderData()
    const[category,setCategory]=useState([]);
    // console.log(id,data)

    useEffect(()=>{
        if(id==0){
            setCategory(data);
            return;
        }
        else if(id=='1'){
            const filteredNews=data.filter(news=>news.others.is_today_pick==true)
            setCategory(filteredNews)
        }
        else{
          const filteredNews=data.filter(news=>news.category_id==id)
        setCategory(filteredNews)
        console.log(filteredNews)
    }
        }
       ,[data,id])



    
    return (
        <div>
           Total <span className='text-secondary'>{category.length}</span> news Found

           <div className='grid gap-3'>
           { category.map(news=><NewsCard news={news} key={news.id}></NewsCard>)
           }

           </div>
        </div>

    );
};

export default Category;
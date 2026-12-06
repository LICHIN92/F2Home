import { useForm } from 'react-hook-form'
import './Edit_item.css'
import React, { useState } from 'react'
import axios from 'axios'
import { useSelector } from 'react-redux'
import AdminConfirmation from '../../components/AdminCofirmation/AdminConfirmation'
import { useNavigate } from 'react-router-dom'

const Edit_Item = () => {
  const [data, setdata] = useState([])
  const [wait, setWait] = useState(false)
  const [Delete, setDelete] = useState(false)
  const { register, handleSubmit } = useForm()
  const apiUrl = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('user')
  const navigate = useNavigate()
  const search = async (data) => {

    if (!data.item) {
      alert('Enter the Item ')
      return
    }
    setWait(true)
    try {
      const find = await axios.post(`${apiUrl}/admin/searchItem`, data,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      setdata(find.data)
      console.log(find.data);

    } catch (error) {
      console.log(error);

    }
  }

  const editSubmit = async (formData) => {
    console.log(formData);
    console.log(token);

    try {
      const payload = {
        id: data[0]._id,
        newName: formData.NewName
      }
      const res = await axios.put(`${apiUrl}/admin/EditItem`, payload,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

      alert(res.data);


    } catch (error) {
      console.log(error);

    }
  }

  const deleteItem = async (id) => {
    try {
      const res = await axios.delete(`${apiUrl}/admin/deleteItem/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      console.log(res.data);
      alert(res.data)
      navigate('/')

    } catch (error) {
      console.log(error);
      alert(error.response.data)
      setDelete(false)
      navigate('/editItem')
    }
  }
  return (
    <div className='Edit_Item'>

      {
        Delete && (
          <AdminConfirmation
            cancel={() => setDelete(false)}
            heading={`Delete ${data[0].Item.toUpperCase()} !`}
            quotes={'Are you sure ?'}
            fun1={deleteItem}
            id={data[0]._id}
          />
        )
      }

      <h1>Edit Item</h1>
      <div className='searchITEM'>
        <form onSubmit={handleSubmit(search)} >
          <input type="text"{...register('item')} placeholder='search...' />
          <button type='submit' >Search</button>
        </form>
      </div>
      {
        wait &&
        (
          data.length > 0 ?

            <div>
              <h3>Edit {data[0].Item}</h3>
              <form onSubmit={handleSubmit(editSubmit)} className='editform'>
                <img src={data[0].pic} alt="" />
                <label htmlFor="">Item Name</label>
                <input type="text" {...register('NewName')} defaultValue={data[0].Item} />
                <button >Change</button>
              </form>
              <div className="delete text-danger " >
                <span onClick={() => { setDelete(true) }} >
                  Delete
                </span>
              </div>
            </div>

            : "no item"
        )
      }

    </div>
  )
}

export default Edit_Item
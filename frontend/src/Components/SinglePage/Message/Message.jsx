import React, { useContext, useEffect, useState } from 'react'
import ReplyMessage from '../ReplyMessage/ReplyMessage'
import axios from 'axios'
import { UserContext } from '../../UserContext/UserContext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom';

const Message = ({ article, getcomment }) => {

    const { user } = useContext(UserContext)
    const [commentreplydesc, setcommentreplydesc] = useState("")
    const [replybutton, setreplybutton] = useState(false)
    const [commentlist, setcommentlist] = useState([])
    const navigate = useNavigate()
    const [deletecommentloader, setdeletecommentloader] = useState(false)
    const [replycommentloader, setreplycommentloader] = useState(false)

    const deletecomment = async () => {
        try {
            setdeletecommentloader(true)
            const res = await axios.delete(`${import.meta.env.VITE_BASE_URL}/api/comment/deletecomment/` + article._id, { withCredentials: true })
            getcomment()
            toast.success('comment is deleted')
        }
        catch (error) {
            console.error(error)
        }
        finally {
            setdeletecommentloader(false)
        }
    }

    const getcommentreply = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/commentreply/comments/` + article._id)
            setcommentlist(res.data)
        }
        catch (error) {
            console.error(error)
        }
    }

    const activereplybutton = () => {
        setreplybutton(true)
    }

    useEffect(() => {
        getcommentreply()
    }, [article._id])

    const handlereplycomment = async () => {
        if (user == null) {
            toast.error("Please Login First !!!")
            navigate("/login")
        }
        else {
            setreplycommentloader(true)
            try {
                const commentreplyobj = {
                    commentid: article._id,
                    comment: commentreplydesc,
                    userid: user._id,
                    email: user.email,
                    username: user.username
                }
                const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/api/commentreply/create`, commentreplyobj, { withCredentials: true })
                //console.log(res.data)
                setreplybutton(false)
                setcommentlist(prevList => [...prevList, res.data]);
                setcommentreplydesc("")
                toast.success('Comment is posted')
            }
            catch (error) {
                console.error(error)
            }
            finally {
                setreplycommentloader(false)
            }
        }
    }

    useEffect(() => {
        getcommentreply()
    }, [])

    const handleDeleteReply = (replyId) => {
        setcommentlist(prevList => prevList.filter(reply => reply._id !== replyId));
    };

    const updatecommentreply = (data) => {
        setcommentlist(prevList => [...prevList, data])
    }

    return (
        <div className="media mb-4">
            <img src="/img/userlogo.png" alt="Image" className="img-fluid mr-3 mt-1" style={{ width: '45px' }} />
            <div className="media-body">
                <h6 className="text-secondary font-weight-bold" >{article.username} <small><i>{article.createdAt && new Date(article.createdAt).toString().slice(0, 10)} {article.createdAt && new Date(article.createdAt).toString().slice(10, 21)}</i></small></h6>
                <p>{article.comment}</p>
                <button className="btn btn-sm btn-outline-secondary" onClick={activereplybutton} >Reply</button>
                {replybutton && (<><div className="form-group mt-2">
                    <input type='text' className="form-control" rows="4" placeholder="Enter reply" required="required" onChange={(e) => setcommentreplydesc(e.target.value)} />
                </div><button className="btn btn-primary font-weight-semi-bold px-4" style={{ height: '50px' }} onClick={handlereplycomment}
                >submit</button> {replycommentloader && <div className="spinner-border text-warning mr-3 mt-3" role="status"  >
                    <span className="sr-only">Loading...</span>
                </div>} </>)}
                {commentlist.length !== 0 && commentlist.map((article, index) => (
                    <ReplyMessage key={index} article={article} onDelete={handleDeleteReply} onUpdate={updatecommentreply} />
                ))}
            </div>
            {deletecommentloader && <div className="spinner-border text-warning mr-3 mt-2" role="status"  >
                <span className="sr-only">Loading...</span>
            </div>}
            {user && user._id === article.userid &&
                (<div>
                    <button className="btn btn-primary font-weight-semi-bold px-4" style={{ height: '50px' }} onClick={deletecomment}
                        type="submit">delete</button>
                </div>)}
        </div>
    )
}

export default Message
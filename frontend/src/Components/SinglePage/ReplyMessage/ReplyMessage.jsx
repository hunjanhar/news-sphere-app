import React, { useContext, useState } from 'react'
import { UserContext } from '../../UserContext/UserContext';
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom';

const ReplyMessage = ({ article, onDelete, onUpdate }) => {

    const { user } = useContext(UserContext)
    const [replybutton, setreplybutton] = useState(false)
    const [commentreplydesc, setcommentreplydesc] = useState("")
    const navigate = useNavigate()
    const [deletecommentloader, setdeletecommentloader] = useState(false)
    const [replycommentloader, setreplycommentloader] = useState(false)

    const postreplycomment = async () => {
        if (user == null) {
            toast.error("Please Login First")
            navigate("/login")
        }
        else {
            try {
                setreplycommentloader(true)
                const commentreplyobj = {
                    commentid: article.commentid,
                    comment: commentreplydesc,
                    userid: user._id,
                    email: user.email,
                    username: user.email
                }
                const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/api/commentreply/create`, commentreplyobj, { withCredentials: true })
                //console.log(res.data)
                setreplybutton(false)
                setcommentreplydesc("")
                onUpdate(res.data)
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

    const deletecommentreply = async () => {
        try {
            setdeletecommentloader(true)
            const res = await axios.delete(`${import.meta.env.VITE_BASE_URL}/api/commentreply/delete/` + article._id, { withCredentials: true })
            //console.log(res.data)
            onDelete(article._id)
            toast.success('Comment is deleted')
        }
        catch (error) {
            console.error(error)
        }
        finally {
            setdeletecommentloader(false)
        }
    }

    const activereplybutton = () => {
        setreplybutton(true)
    }

    return (
        <div className="media mt-4">
            <img src="/img/userlogo.png" alt="Image" className="img-fluid mr-3 mt-1"
                style={{ width: '45px' }} />
            <div className="media-body">
                <h6 className="text-secondary font-weight-bold" >{article.username} <small><i>{article.createdAt && new Date(article.createdAt).toString().slice(0, 10)} {article.createdAt && new Date(article.createdAt).toString().slice(10, 21)}</i></small></h6>
                <p>{article.comment}</p>
                <button className="btn btn-sm btn-outline-secondary" onClick={activereplybutton} >Reply</button>
                {replybutton && (<><div className="form-group mt-2">
                    <input type='text' className="form-control" rows="4" placeholder="Enter reply" required="required" onChange={(e) => setcommentreplydesc(e.target.value)} />
                </div><button className="btn btn-primary font-weight-semi-bold px-4" style={{ height: '50px' }} onClick={postreplycomment}
                >submit</button> {replycommentloader && <div className="spinner-border text-warning mr-3 mt-2" role="status"  >
                    <span className="sr-only">Loading...</span>
                </div>} </>)}
            </div>
            {deletecommentloader && <div className="spinner-border text-warning mr-3 mt-2" role="status"  >
                <span className="sr-only">Loading...</span>
            </div>}
            {user && user._id === article.userid &&
                (<div>
                    <button className="btn btn-primary font-weight-semi-bold px-4" style={{ height: '50px' }} onClick={deletecommentreply}
                        type="submit">delete</button>
                </div>)}
        </div>
    )
}

export default ReplyMessage
import './Blog2.css';

const Blog2 =()=>{

    return(
        <div className='container-blog2' >
            <p>Post a comment</p>
            <input type="text" placeholder=' Your comment'/>
            <input type="text" placeholder=' Your name'/>
            <input type="text" placeholder=' Your email'/>
           <div className="checkbox-group">
              <input type="checkbox" />
              <p>Save my name, email, and website in this browser for the next time I comment.</p>
            </div>
          <button className='btn-blog2' type='submit'>Submit</button>

        </div>
    )

}
export default Blog2;


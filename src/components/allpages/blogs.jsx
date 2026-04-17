import React from 'react'
import Blogsection1 from '../pages_components/blog/cozoneblogsec1'
import CozonesBlog from '../pages_components/blog/cozoneblogsec2'
import BlogList from '../pages_components/blog/cozoneblogfirstpage'

function Blogssection() {
    return (
        <>
            <Blogsection1 heading={"DeskShare Blog"} text={"Insights, updates, and stories about the future of flexible work in Pakistan"} />
            <BlogList />
        </>
    )
}

export default Blogssection

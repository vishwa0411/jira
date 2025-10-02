import gif from './jira.png';
function BasicExample(){
    return (
        <div>
            <div className="container" Style="background-color:#daedf5;">
                <div className="row">
                    <div className="col-md-3"><br></br>
                        <img Style="height:20px; width:20px; margin-top:=15px; " src={gif}/>
                        <p><b>Company</b></p>
                        <p><b>Careers</b></p>
                        <p><b>Events</b></p>
                        <p><b>Blogs</b></p>
                        <p><b>Investor Relations</b></p>
                        <p><b>Atlassian Foundation</b></p>
                        <p><b>Press kit</b></p>
                        <p><b>Contact us</b></p>
                    </div>
                    <div className='col-md-3'><br></br>
                        
                       <h5> Products</h5>
                        <p>Rovo</p>
                        <p>Jira</p>
                        <p>Jira Align</p>
                        <p>Jira Service Management</p>
                        <p>Confluence</p>
                       <p> Loom</p>
                       <p> Trello</p>
                        <p>Bitbucket</p>

                    </div>
                    <div className='col-md-3'><br></br>
                       <h5>Resources</h5>
                       <p>Technical support</p>
                       <p> Purchasing & licensing</p>
                        <p>Atlassian Community</p>
                        <p>Knowledge base</p>
                       <p>Marketplace</p>
                       <p>My account</p>

                    </div>
                    <div className='col-md-3'><br></br>
                        <h5>Learn</h5>
                           <p> Partners</p>
                           <p> Training & certification</p>
                           <p> Documentation</p>
                           <p> Developer resources</p>
                           <p> Enterprise services</p>
                    </div>
                </div>
            </div>
            <div className='container'>
                <div className='row'>
            <div className='col-md-2'>
                <p>Copyright © 2025 Atlassian</p>
            </div>
            <div className='col-md-3'>
                <p>Privacy policy</p>
            </div>
            <div className='col-md-3'>
                <p>Terms</p>
            </div>
            <div className='col-md-3'>
                <p>Impressum</p>
            </div>
            <div className='col-md-1'>
                <p>English▾</p>
            </div>
            </div>
            </div>
        </div>
    );
}
export default BasicExample;
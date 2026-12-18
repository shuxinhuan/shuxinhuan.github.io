import { Divider } from "antd"
import './About.css'

function About () {
  return (
    <div id="about">
      <div className="avatar">
        <img src="/img/sxh.jpg" />
        <div className="greeting">
          <div>
            <span style={{fontFamily: 'semibold', fontSize: 28}}>Hi! I'm <span className="bg-hl">Xinhuan Shu</span></span>
            <span style={{fontFamily: 'SimSun', fontWeight: 300, marginLeft: 5 }}>(舒欣欢)</span>
          </div>

          <div className="positions">
            <span style={{ fontSize: 18, fontFamily: 'sans-serif', fontWeight: 300, color: 'rgb(40, 40, 40)' }}>
              <span> Assistant Professor </span>
              <span>@ Zhejiang University</span>
            </span>
            <span style={{ fontSize: 16, fontFamily: 'sans-serif', fontWeight: 300, paddingTop: 3 }}>Data Visualization 📊 / Human-AI Interaction <span>&#129302;</span> </span>
          </div>

          <div className="links">
            <a href="mailto:xinhuan.shu@gmail.com"><i className="fa-solid fa-envelope fa-xl"></i></a>
            <a href="https://scholar.google.com/citations?hl=en&user=S4bByOIAAAAJ"><i className="fa-brands fa-google fa-xl"></i></a>
            <a href="https://twitter.com/shuxinhuan"><i className="fa-brands fa-twitter fa-xl"></i></a>
          </div>
        </div>
      </div>

      <Divider />
      <div className="content">
        <p>
          I'm a <b style={{ fontWeight: 500 }}>tenure-track assistant professor</b> (ZJU 100 Young Professor) at <a className="hl-about" href="http://www.cst.zju.edu.cn">School of Software Technology, Zhejiang University</a>. 
          I'm also a faculty member of <a className="hl-about" href="https://zjuidg.org/">Interactive Data Group</a>, led by <a className="hl-about" href="https://www.ycwu.org/">Prof. Yingcai Wu</a> at <a className="hl-about" href="https://www.cad.zju.edu.cn/">State Key Lab of CAD&CG, Zhejiang University</a>. 
          My work studies how to <span className="hl">empower people to engage confidently and critically with data through intelligent visualization tools</span>. More recently, I focus on <span className="hl">designing collaborative AI agents that embrace imprecise, evolving human intent</span>.
          {/* My research focuses on <span className="hl">designing human–AI collaborative systems</span> to democratize how people engage with data through visualization. My vision is to <span className="hl">enable everyone to confidently and critically explore, communicate, and act on data and AI</span>. */}
         </p>
        {/* My work facilitates a broad spectrum of data activities, such as data wrangling, analysis, decision-making, and storytelling, with a strong emphasis on promoting data and AI literacy for all.   */}

        {/* My research aims to <span className="hl">engage humans in interacting with the world of data through visualization</span>. */}
        

        <p>
          Before joining Zhejiang University, I spent some great years in the UK at at <a className="hl-about" href="https://www.ncl.ac.uk/">Newcastle University</a>, as a Lecturer (Assistant Professor) and Program Director of the MSc in Human-Centred AI, and at the <a className="hl-about" href="https://www.ed.ac.uk/">University of Edinburgh</a>, as a postdoc with <a className="hl-about" href="https://benjbach.github.io/" target="_blank">Dr. Benjamin Bach</a> in <a className="hl-about" href="https://vishub.net/">VisHub</a>. I obtained my Ph.D. from the <a className="hl-about" href="https://www.ust.hk/">Hong Kong University of Science and Technology (HKUST)</a>, supervised by <a className="hl-about" href="http://huamin.org/" target="_blank">Prof. Huamin Qu</a> in <a className="hl-about" href="http://vis.cse.ust.hk/" target="_blank">VisLab</a>. 
        </p>

        {/* <p>
          I love <a className="hl-about" href="https://mp.weixin.qq.com/s/vLXPe7LJL0aqsYt65qCWDA" target="_blank">writing</a>, traveling, vlogging, and playing pianos in my spare time.
        </p> */}

        {/* <p>
          🙌 I am actively seeking <b>motivated students</b> to work on Data Visualization (VIS) and Human-Computer Interaction (HCI).
          Please find more excited projects and information in <a className="hl-about">work with me</a> if you are interested in!
        </p> */}

        <div className="recruit-card">
          <span className="recruit-title">
            <span className="pulse-dot" aria-hidden="true"></span>
            I'm hiring! 
          </span>

          <p className="recruit-text">
            I am actively seeking motivated PhD, master's, and undergraduate students, as well as visiting scholars and interns, to join my research group! If you're interested in <b>Human-AI Interaction</b>, <b>Visualization</b>, and <b>Large Language Models</b>, feel free to reach out. See <a className="text-hl" href='https://shuxinhuan.github.io/#prospectives'>working with me</a> for details!
          </p>
        </div>


      </div> 


    </div>
  )
}

export default About
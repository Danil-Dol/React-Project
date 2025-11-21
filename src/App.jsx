import { useState } from 'react'


import MyButton from './components/ui/MyButtom.jsx'
import Card from './components/ui/card.jsx'
import CustomHeader from './components/ui/Header.jsx'
import CustomFooter from './components/ui/footer.jsx'
import Container from './components/ui/container.jsx'
import ButtonCard from './components/ui/ButtonCard.jsx'

import styles from "./prikol.module.css"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <CustomHeader/>
      <Container>
        
        <Card>
          <img className={styles.styleForImg} src="./Vue.js_Logo_2.svg.png" alt="Vue.js Logo"/>
          <ButtonCard onClick={() => alert("«Изучить Vue.JS» пока не доступно!")}>Изучить Vue.JS</ButtonCard>
        </Card>

        <Card>
          <img className={styles.styleForImg} src="./HTML5_logo_and_wordmark.svg.png" alt="HTML5 Logo"/>
          <ButtonCard onClick={() => alert("«Изучить HTML» пока не доступно!")}>Изучить HTML</ButtonCard>
        </Card>

        <Card>
          <img className={styles.styleForImg} src="./CSS3_logo_and_wordmark.svg.png" alt="CSS Logo"/>
          <ButtonCard onClick={() => alert("«Изучить CSS» пока не доступно!")}>Изучить CSS</ButtonCard>
        </Card>

        <Card>
          <img className={styles.styleForImg} src="./Unofficial_JavaScript_logo_2.svg.png" alt="JS Logo"/>
          <ButtonCard onClick={() => alert("«Изучить JS» пока не доступно!")}>Изучить JS</ButtonCard>
        </Card>

        <Card>
          <img className={styles.styleForImg} src="./React-icon.svg.png" alt="React Logo"/>
          <ButtonCard onClick={() => alert("«Изучить React» пока не доступно!")}>Изучить React</ButtonCard>
        </Card>

        <Card>
          <img className={styles.styleForImg} src="./git.png" alt="Git Logo"/>
          <ButtonCard onClick={() => alert("«Изучить Git» пока не доступно!")}>Изучить Git</ButtonCard>
        </Card>

        <Card>
          <img className={styles.styleForImg} src="./docker.png" alt="Docker Logo"/>
          <ButtonCard onClick={() => alert("«Изучить Docker» пока не доступно!")}>Изучить Docker</ButtonCard>
        </Card>

        <Card>
          <img className={styles.styleForImg} src="./Typescript_logo_2020.svg.png" alt="TypeScript Logo"/>
          <ButtonCard onClick={() => alert("«Изучить TypeScript» пока не доступно!")}>Изучить TypeScript</ButtonCard>
        </Card>

        <Card>
          <img className={styles.styleForImg} src="./Microsoft_.NET_logo.svg.png" alt=".NET Logo"/>
          <ButtonCard onClick={() => alert("«Изучить .NET» пока не доступно!")}>Изучить .NET</ButtonCard>
        </Card>

      </Container>

      <CustomFooter/>
    </>
  )
}

export default App

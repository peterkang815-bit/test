import { useState } from 'react'
import './App.css'

function App() {
  const [currentLocation, setCurrentLocation] = useState('중앙 운동장')
  const [userName, setUserName] = useState('라이거')
  const [showUI, setShowUI] = useState(true)
  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: 'gazel', message: '안녕하세요', avatar: '👤', date: '2025년 08월 12일 화요일' },
    { id: 2, user: 'grizzly', message: '期待第四季女高!', avatar: '🐻', date: '2025년 08월 12일 화요일' },
    { id: 3, user: 'MY CHU NAE', message: 'MY CHU NAE', avatar: '👧', date: '2025년 08월 13일 수요일' },
    { id: 4, user: '삼교천', message: '삼교천', avatar: '🌊', date: '2025년 08월 13일 수요일' }
  ])
  const [chatInput, setChatInput] = useState('')
  const [chatTab, setChatTab] = useState('전체')
  const [gumCount, setGumCount] = useState(0)

  const locations = [
    { name: '중앙 운동장', description: '송화학교의 중심 운동장입니다. "SONGHWA 1973"의 정신이 깃든 공간입니다.' },
    { name: '본관', description: '본관 건물입니다. "蒼松의 기운으로 굳세어라"라는 교훈이 새겨져 있습니다.' },
    { name: '송화학생관', description: '학생들이 생활하는 기숙사 건물입니다.' },
    { name: '체육관', description: '체육 활동과 학교 행사를 위한 다목적 체육관입니다.' },
    { name: '정문', description: '송화학교의 정문입니다. "수험생 여러분 수고하셨습니다!"라는 축하 메시지가 걸려있습니다.' }
  ]

  const handleLocationChange = (location) => {
    setCurrentLocation(location.name)
  }

  const toggleUI = () => {
    setShowUI(!showUI)
  }

  const sendMessage = () => {
    if (chatInput.trim()) {
      const newMessage = {
        id: chatMessages.length + 1,
        user: userName,
        message: chatInput,
        avatar: '🐯',
        date: new Date().toLocaleDateString('ko-KR', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric',
          weekday: 'long'
        })
      }
      setChatMessages([...chatMessages, newMessage])
      setChatInput('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage()
    }
  }

  return (
    <div className="metaverse-app">
      {/* 2D 아이소메트릭 캠퍼스 */}
      <div className="campus-container">
        {/* 중앙 운동장 */}
        <div className="central-field">
          <div className="field-logo">
            <div className="school-emblem">🎓</div>
            <div className="school-name">SONGHWA 1973</div>
          </div>
          <div className="field-stand"></div>
        </div>

        {/* 본관 */}
        <div className="main-building">
          <div className="building-roof"></div>
          <div className="building-body">
            <div className="building-windows"></div>
            <div className="building-entrance">
              <div className="entrance-canopy">본관</div>
              <div className="entrance-motto">蒼松의 기운으로 굳세어라</div>
            </div>
          </div>
          <div className="building-trees"></div>
        </div>

        {/* 송화학생관 */}
        <div className="dormitory">
          <div className="dormitory-roof">송화학생관</div>
          <div className="dormitory-body"></div>
        </div>

        {/* 체육관 */}
        <div className="gymnasium">
          <div className="gym-roof">체육관</div>
          <div className="gym-body"></div>
        </div>

        {/* 정문 */}
        <div className="main-gate">
          <div className="gate-banner">수험생 여러분 수고하셨습니다!</div>
          <div className="gate-body">
            <div className="gate-pillar left"></div>
            <div className="gate-door"></div>
            <div className="gate-pillar right"></div>
          </div>
          <div className="gate-guardhouse"></div>
        </div>

        {/* 도로와 나무들 */}
        <div className="roads">
          <div className="road-horizontal"></div>
          <div className="road-vertical"></div>
        </div>
        <div className="trees">
          <div className="tree tree-1">🌳</div>
          <div className="tree tree-2">🌳</div>
          <div className="tree tree-3">🌳</div>
          <div className="tree tree-4">🌳</div>
          <div className="tree tree-5">🌳</div>
          <div className="tree tree-6">🌳</div>
        </div>

        {/* 펜스와 담장 */}
        <div className="fence-horizontal"></div>
        <div className="fence-vertical"></div>

        {/* 아바타들 */}
        <div className="avatar avatar-user" style={{ left: '45%', top: '60%' }}>
          <div className="avatar-icon">🐯</div>
          <div className="avatar-name">{userName}</div>
        </div>
        <div className="avatar avatar-friend-1" style={{ left: '35%', top: '55%' }}>
          <div className="avatar-icon">👤</div>
          <div className="avatar-name">gazel</div>
        </div>
        <div className="avatar avatar-friend-2" style={{ left: '55%', top: '65%' }}>
          <div className="avatar-icon">🐻</div>
          <div className="avatar-name">grizzly</div>
        </div>
      </div>

      {/* UI 컨트롤 */}
      {showUI && (
        <div className="ui-overlay">
          {/* 좌측 상단 메뉴 */}
          <div className="left-menu">
            <div className="menu-bar">
              <button className="menu-btn">☰</button>
              <button className="menu-btn">🔔</button>
              <button className="menu-btn">📍</button>
              <button className="menu-btn">🛍️</button>
              <button className="menu-btn">🕐</button>
            </div>
            <div className="gum-bar">
              <span className="gum-count">{gumCount} 껌</span>
              <button className="gum-btn">✏️</button>
            </div>
          </div>

          {/* 우측 상단 컨트롤 */}
          <div className="right-controls">
            <button className="control-btn">🔍+</button>
            <button className="control-btn">🔍-</button>
            <button className="control-btn">🔄</button>
            <button className="control-btn">⛶</button>
          </div>

          {/* 채팅 창 */}
          <div className="chat-window">
            <div className="chat-header">
              <div className="chat-tabs">
                <button 
                  className={`chat-tab ${chatTab === '전체' ? 'active' : ''}`}
                  onClick={() => setChatTab('전체')}
                >
                  전체
                </button>
                <button 
                  className={`chat-tab ${chatTab === '프라이빗' ? 'active' : ''}`}
                  onClick={() => setChatTab('프라이빗')}
                >
                  프라이빗
                </button>
              </div>
            </div>
            <div className="chat-messages">
              {chatMessages.map((msg) => (
                <div key={msg.id} className="chat-message">
                  <div className="message-avatar">{msg.avatar}</div>
                  <div className="message-content">
                    <div className="message-user">{msg.user}</div>
                    <div className="message-text">{msg.message}</div>
                    <div className="message-date">{msg.date}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="chat-input-container">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="메시지를 입력하세요..."
                className="chat-input"
              />
              <button onClick={sendMessage} className="send-btn">전송</button>
            </div>
            <div className="chat-notice">
              로그인 후 아바타를 꾸며보세요 X
            </div>
          </div>

          {/* 하단 이모티콘 바 */}
          <div className="emoji-bar">
            <button className="emoji-btn">👍</button>
            <button className="emoji-btn">❤️</button>
            <button className="emoji-btn">😊</button>
            <button className="emoji-btn">🎉</button>
            <button className="emoji-btn">🔥</button>
            <button className="emoji-btn">💯</button>
            <button className="emoji-btn">✨</button>
            <button className="emoji-btn">🚀</button>
          </div>
        </div>
      )}

      {/* UI 토글 버튼 */}
      <button className="ui-toggle" onClick={toggleUI}>
        {showUI ? '👁️' : '👁️‍🗨️'}
      </button>

      {/* 위치 정보 팝업 */}
      <div className="location-info">
        <h4>{currentLocation}</h4>
        <p>{locations.find(loc => loc.name === currentLocation)?.description}</p>
      </div>
    </div>
  )
}

export default App

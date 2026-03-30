

export default function Footer() {
    return (
        <footer style={{ padding: 20,
         textAlign: "center",
          backgroundColor: "#1a1a1a",
          color: "white",
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px"
        }}>
            <p>Luiz Felipe Luz de Sá - Todos os direitos reservados ©</p>
            <img src="https://images.vexels.com/media/users/3/137419/isolated/preview/b1a3fab214230557053ed1c4bf17b46c-logo-do-icone-do-twitter.png" alt="Logo" style={{ maxWidth: "50px"}} />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" alt="Logo" style={{ maxWidth: "50px"}} />
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Logo" style={{ maxWidth: "50px"}} />
        </footer>
    );
}

interface Message {
  message : String;
}

export default function ErrorMessage(message : Message) {
    return <div><p>{message.message}</p></div>
}
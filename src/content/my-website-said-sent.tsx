export default function Body() {
  return (
    <>
      <p>
        I rebuilt this website over Christmas, then sent myself a message
        through the contact form. It said “sent”. I checked my
        inbox and there was nothing there.
      </p>
      <p>
        The form handed each message to an automation tool, and the tool said
        thanks, got it. That was the only thing the website ever checked. What
        happened to the message after that, nobody was looking at. So everyone
        who used it got a nice confirmation, whether or not I ever saw what they
        wrote.
      </p>
      <h2>The fix was small</h2>
      <p>
        I took the automation tool out. The site now sends me the email itself,
        and if that fails the person sees an error and keeps what they typed.
        Then we ran the test again, and this time the message on the screen
        didn&apos;t count. The test only passed once the email was in my inbox.
      </p>
      <h2>“Done” is a claim</h2>
      <p>
        I build AI systems for a living, and this is the same problem in a
        smaller box. An AI agent will tell you it updated the record, booked the
        meeting or sent the invoice. Usually it did. But “I did it” and “it
        happened” are two different things, and you only find the gap if you go
        and look at the thing itself.
      </p>
      <p>
        It&apos;s the same with the bigger question of whether AI is working in
        your business. Most teams can&apos;t say if it saves them any time. The
        ones who can timed the job before, timed it after, and kept the number.
      </p>
      <p>
        So if you have a contact form, go and send yourself a message today. Then
        check it turned up.
      </p>
    </>
  );
}

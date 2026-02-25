import AnimatedHeaderSection from '../components/AnimatedHeaderSection';
import Marquee from '/components/Marquee';

const Contact = () => {
  const text = `Got a question, how or project Idea?
    WE’D love to hear from you and discus further!`;
  const items = [
    'just imagin, I code',
    'just imagin, I code',
    'just imagin, I code',
    'just imagin, I code',
    'just imagin, I code',
  ];

  return (
    <section
      id="contact"
      className="flex flex-col justify-between min-h-sreen bg-black"
    >
      <div>
        <AnimatedHeaderSection
          subTitle={'Code with purpose, Built to scale'}
          title={'About'}
          text={text}
          textColor={'text-white'}
          withScrollTrigger={true}
        />

        <div className="flex px-10 font-light text0white uppercase lg:text-[32px] text-[26px] leading-none mb-10">
          <div className="flex flex-col w-full gap-10">
            <div className="social-link">
              <h2>E-mail</h2>
              <div />
              <p>marshallhch@gmail.com</p>
            </div>
            <div className="social-link">
              <h2>Phone</h2>
              <div />
              <p>+82 10-9876-5432</p>
            </div>
            <div className="social-link">
              <h2>Social Media</h2>
              <div />
              <div>
                {socials.map((social, index) => (
                  <a href={social.href} key={index}>
                    {'{ '} {social.name}
                    {' }'}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Marquee />
    </section>
  );
};

export default Contact;

import React from 'react';
import MainLayout from '../components/layout/MainLayout';

function LegalPage() {
  return (
    <MainLayout>
      <section className="xl:pt-[170px] pt-[140px] pb-14">
  <div className="main-container">
    <div className="text-center">
      <h1 data-ns-animate data-delay="0.2" className="font-normal">Legal notice</h1>
    </div>
  </div>
</section>

      <section className="pb-16 lg:pb-20 xl:pb-28">
  <div className="main-container">
    <div className="mx-auto w-full max-w-[950px]">
      <div data-ns-animate data-delay="0.1" className="space-y-3 py-8">
        <h2 className="text-heading-4 font-normal">Publisher:</h2>
        <p>
          The
          <a href="#" className="text-primary-500 ">https://www.Nexsas.ai</a> website is
          published by: <br />
          Nexsas is registered in the Trade and Companies Register under number 000000000. <br />
          Registered office: 45 Innovation Avenue, Level 3 – San Francisco, CA 94107, USA <br />
          Intracommunity VAT number: US000000000 <br />
          E-mail address:
          <a href="mailto:contact@Nexsas.ai" className="text-primary-500 "
            >contact@Nexsas.ai</a
          >
        </p>
      </div>
      <div data-ns-animate data-delay="0.2" className="space-y-3 py-8">
        <h2 className="text-heading-4 font-normal">Director of publication :</h2>
        <p>Mr. Alex Turner, Chief Executive Officer</p>
      </div>
      <div data-ns-animate data-delay="0.3" className="space-y-3 py-8">
        <h2 className="text-heading-4 font-normal">Hosting provider:</h2>
        <p>
          The <a href="#" className="text-primary-500 ">https://www.Nexsas.ai</a>
          <br />
          website is hosted by: Vercel, Inc. <br />
          Headquarters: 440 N Barranca Ave #4133, Covina, CA 91723, USA<br />
          Email:
          <a href="mailto:support@vercel.com" className="text-primary-500 "
            >support@vercel.com</a
          >
        </p>
      </div>
      <div data-ns-animate data-delay="0.4" className="space-y-3 py-8">
        <h2 className="text-heading-4 font-normal">Development:</h2>
        <p>
          This website has been designed and developed by Nexsas Design Studio. <br />
          Website:
          <a href="#" className="text-primary-500 ">https://www.Nexsas.design</a>
        </p>
      </div>
    </div>
  </div>
</section>
    </MainLayout>
  );
}

export default LegalPage;

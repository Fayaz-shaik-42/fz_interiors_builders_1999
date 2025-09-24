// components/Layout.js
import Header from './Header';
import Footer from './Footer'; // Footer component includes the call-to-action banner

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
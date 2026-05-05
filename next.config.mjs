import './globals.css';

export const metadata = {
  title: 'כסף נוזל | מחשבון חיסכון אישי',
  description: 'גלה תוך 3 דקות איפה נעלמים לך מאות שקלים בחודש וקבל דוח חיסכון אישי.',
  openGraph: {
    title: 'כסף נוזל | מחשבון חיסכון אישי',
    description: 'מחשבון חינמי שמזהה דליפות כסף בתקציב החודשי שלך.',
    type: 'website'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}

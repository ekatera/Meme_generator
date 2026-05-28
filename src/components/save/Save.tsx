import html2canvas from 'html2canvas';

type SaveProps = {
  targetClass: string;
};

const Save = ( { targetClass }: SaveProps ) => {
  const saveMeme = () => {
    const element = document.querySelector(`.${targetClass}`) as HTMLDivElement;
    html2canvas( element ).then( ( canvas ) => {
      const link = document.createElement( "a" );
      link.download = "meme.png";
      link.href = canvas.toDataURL();
      link.click();
    });
  };

  return <button onClick={ saveMeme }> Download </button>;
};

export default Save;
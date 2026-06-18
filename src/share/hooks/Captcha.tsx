import { useEffect, useRef } from 'react';
//生成验证码hooks
export default function Captcha({ onCaptchaChange,setCode }: { onCaptchaChange: (code: string) => void,setCode:any }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // const [code, setCode] = useState('');

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKMNPQRSTWXYZ23456789abcdefghijklmnopqrstuvwxyz';
    let newCode = '';
    for (let i = 0; i < 4; i++) {
      newCode += chars[Math.floor(Math.random() * chars.length)];
    }
    setCode(newCode);
    onCaptchaChange(newCode);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = 'lightgray';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = 'bold 24px monospace';
    ctx.fillStyle = '#333';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(newCode, canvas.width / 2, canvas.height / 2);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  return (
    <div onClick={generateCaptcha} css={{ cursor: 'pointer' }}>
      <canvas ref={canvasRef} width={120} height={40} />
    </div>
  );
}
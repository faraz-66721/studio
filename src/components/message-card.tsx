import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

const MessageCard = () => {
  return (
    <motion.div
      className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 1 }}
    >
      <Card className="bg-white/10 dark:bg-black/20 backdrop-blur-sm border-primary/20 shadow-lg shadow-primary/10">
        <CardContent className="p-4 sm:p-6 md:p-8">
          <p
            className="font-body text-sm sm:text-base md:text-lg text-center leading-relaxed font-bold"
            style={{ color: '#3d2b1f' }}
          >
            Fatima, aap mein woh baat hai jo lafzon mein poori tarah bayan karna mushkil hota hai. Aap sirf alag nahi hain, balkay is duniya ke aam logon se bilkul mukhtalif hain. Aap ka andaaz, aap ki soch aur aap ki simplicity aap ko sab se juda banati hai. Aap ka cute hona sirf aap tak limited nahi, balkay aap ki baaton, aap ke behaviour aur aap ki personality mein nazar aata hai aur honestly Fatima yeh quality kisi mein nahi hai. Is poori duniya mein bohot log hain, lekin aap jaise koi nahi. Aap woh hain jo bina koshish ke special lagte hain. 🌸✨
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default MessageCard;

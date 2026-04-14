import { useParams } from 'react-router-dom';

const policies = {
  shipping: {
    title: 'Shipping Policy',
    content: `
      <p>We offer worldwide shipping to most countries. Our goal is to provide you with the best shipping options, no matter where you live.</p>
      <h3>Shipping Times</h3>
      <p>Our standard shipping time is 7-15 business days. Please note that these are estimates and can vary based on your local customs processing times.</p>
      <h3>Order Processing</h3>
      <p>All orders are processed within 1-3 business days. Orders are not shipped or delivered on weekends or holidays.</p>
      <h3>Tracking</h3>
      <p>Once your order has shipped, you will receive an email with a tracking number so you can follow its journey.</p>
    `
  },
  returns: {
    title: 'Returns & Refunds',
    content: `
      <p>We want you to be 100% satisfied with your purchase. If you're not happy, we're here to help.</p>
      <h3>30-Day Money Back Guarantee</h3>
      <p>You have 30 calendar days to return an item from the date you received it. To be eligible for a return, your item must be unused and in the same condition that you received it.</p>
      <h3>Refunds</h3>
      <p>Once we receive your item, we will inspect it and notify you that we have received your returned item. We will immediately notify you on the status of your refund after inspecting the item.</p>
      <h3>Shipping Costs</h3>
      <p>You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are non-refundable.</p>
    `
  },
  privacy: {
    title: 'Privacy Policy',
    content: `
      <p>Your privacy is important to us. It is Ryvap's policy to respect your privacy regarding any information we may collect from you across our website.</p>
      <h3>Information We Collect</h3>
      <p>We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent.</p>
      <h3>Data Security</h3>
      <p>We protect the data we store within commercially acceptable means to prevent loss and theft, as well as unauthorized access, disclosure, copying, use or modification.</p>
    `
  },
  about: {
    title: 'About Ryvap',
    content: `
      <p>Ryvap was founded with a simple mission: to make high-quality everyday tech accessible to everyone.</p>
      <p>We believe that you shouldn't have to pay a premium for comfort, style, and performance. Our team works directly with manufacturers to cut out the middleman and pass the savings on to you.</p>
      <p>Based in the heart of the tech world, we are constantly innovating and searching for the next product that will make your life easier and more enjoyable.</p>
    `
  },
  contact: {
    title: 'Contact Us',
    content: `
      <p>Have a question? We'd love to hear from you!</p>
      <p><strong>Email:</strong> support@ryvap.com</p>
      <p><strong>Hours:</strong> Monday - Friday, 9am - 5pm EST</p>
      <p>Our support team typically responds within 24 hours.</p>
    `
  }
};

export default function PolicyPage() {
  const { type } = useParams<{ type: string }>();
  const policy = policies[type as keyof typeof policies];

  if (!policy) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Policy not found</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">{policy.title}</h1>
      <div 
        className="prose prose-slate mt-8 max-w-none text-slate-600"
        dangerouslySetInnerHTML={{ __html: policy.content }}
      />
    </div>
  );
}

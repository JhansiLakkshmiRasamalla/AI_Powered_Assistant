// graphql/resolvers.ts
export const resolvers = {
    Query: {
      faqs: (_: any, args: { question?: string }) => {
        const data = [
          { id: 1, question: "How to apply?", answer: "Go to the admissions portal." },
          { id: 2, question: "Where is the library?", answer: "The library is in Building C." },
          { id: 3, question: "What are office hours?", answer: "Monday to Friday, 9 AM to 5 PM." },
        ];
  
        const search = args.question?.toLowerCase();

if (search) {
  return data.filter((faq) =>
    faq.question.toLowerCase().includes(search)
  );
}
  
        return data;
      },
    },
  };
  
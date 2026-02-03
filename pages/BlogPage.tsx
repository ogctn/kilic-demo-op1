import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { blogPosts } from '../constants';
import { Link } from 'react-router-dom';

const BlogPostCard: React.FC<typeof blogPosts[0]> = ({ icon: Icon, category, title, excerpt, date, author }) => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-200/80 flex flex-col">
            <div className="flex items-center justify-between mb-4">
                 <span className={`inline-flex items-center gap-2 bg-sky-100 text-sky-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider`}>
                    <Icon className="w-4 h-4" /> {category}
                </span>
                <span className="text-xs text-slate-500">{date}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 flex-grow">{title}</h3>
            <p className="text-slate-600 mb-4">{excerpt}</p>
            <div className="border-t border-slate-200 pt-4 mt-auto">
                <p className="text-sm text-slate-500">Yazar: <span className="font-medium text-slate-700">{author}</span></p>
            </div>
        </div>
    );
};

const BlogPage: React.FC = () => {
  return (
    <div className="pt-24 bg-slate-50">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <span className="inline-block bg-sky-100 text-sky-600 text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
                    BİLGİ MERKEZİ
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto">
                    Sektörden <span className="text-sky-500">Güncel Bilgiler</span> ve Analizler
                </h1>
                <p className="mt-6 text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto">
                    Enerji verimliliği, sürdürülebilirlik ve iklim kanunu uyumu konularında uzmanlarımızın hazırladığı makalelerle bilgilenin.
                </p>
            </div>
        </section>

        {/* Blog Posts Section */}
        <section className="py-20 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post, index) => (
                        <BlogPostCard key={index} {...post} />
                    ))}
                </div>
            </div>
        </section>
    </div>
  );
};

export default BlogPage;

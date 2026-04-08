"use client";

import React from 'react';
import Link from 'next/link';

export default function InboxDetailPage({ params }: { params: { id: string } }) {
    return (
        <div className="pb-10">
            <div className="mb-6">
                <h2 className="text-[28px] font-bold text-[#202224]">Inbox</h2>
            </div>

            <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[calc(100vh-200px)]">
                {/* HEADER CHAT */}
                <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white z-10">
                    <div className="flex items-center gap-4">
                        <Link href="/inbox" className="w-8 h-8 flex items-center justify-center bg-gray-50 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
                            <i className="fas fa-chevron-left text-xs"></i>
                        </Link>
                        <div className="flex items-center gap-3">
                            <h3 className="font-bold text-[#202224] text-[16px]">Minerva Barnett</h3>
                            <span className="px-2 py-0.5 bg-purple-50 text-purple-500 text-[10px] font-bold rounded">Friends</span>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="w-8 h-8 flex items-center justify-center border border-gray-100 rounded-lg text-gray-400 hover:bg-gray-50"><i className="fas fa-star text-[10px]"></i></button>
                        <button className="w-8 h-8 flex items-center justify-center border border-gray-100 rounded-lg text-gray-400 hover:bg-gray-50"><i className="fas fa-trash text-[10px]"></i></button>
                    </div>
                </div>

                {/* AREA PESAN */}
                <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
                    {/* Pesan Masuk */}
                    <div className="flex items-start gap-4">
                        <img src="https://i.pravatar.cc/150?u=minerva" className="w-10 h-10 rounded-full flex-shrink-0 border border-gray-100" alt="" />
                        <div className="max-w-[70%]">
                            <div className="flex items-center gap-3 mb-2">
                                <span className="font-extrabold text-[14px] text-[#202224]">Minerva Barnett</span>
                                <span className="text-[11px] text-gray-400 font-bold">to me</span>
                            </div>
                            <div className="bg-[#F5F6FA] p-5 rounded-2xl rounded-tl-none text-[13px] text-[#202224] font-semibold leading-relaxed">
                                Hi, I hope you are doing well. I am waiting for your response about the new updates. Can we schedule a meeting for tomorrow?
                            </div>
                        </div>
                    </div>

                    {/* Pesan Keluar */}
                    <div className="flex flex-row-reverse items-start gap-4">
                        <div className="max-w-[70%] flex flex-col items-end">
                            <div className="bg-[#4880FF] p-5 rounded-2xl rounded-tr-none text-[13px] text-white font-semibold leading-relaxed shadow-lg shadow-blue-100">
                                Hi Minerva, I will be available at 10:00 AM tomorrow. Let me know if that works for you!
                            </div>
                            <div className="mt-2 flex items-center gap-2">
                                <span className="text-[10px] text-gray-400 font-bold">6.38 pm</span>
                                <i className="fas fa-ellipsis-v text-[10px] text-gray-300"></i>
                            </div>
                        </div>
                    </div>
                </div>

                {/* INPUT BAR BAWAH */}
                <div className="p-6 bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.02)]">
                    <div className="flex items-center gap-4">
                        <button className="text-gray-400 hover:text-[#4880FF] transition-colors">
                            <i className="fas fa-microphone text-lg"></i>
                        </button>

                        <input
                            type="text"
                            placeholder="Write message..."
                            className="flex-1 text-[14px] text-[#202224] font-semibold focus:outline-none placeholder:text-gray-300 py-2"
                        />

                        <div className="flex items-center gap-5">
                            <button className="text-gray-400 hover:text-gray-600 transition-colors"><i className="fas fa-paperclip text-lg"></i></button>
                            <button className="text-gray-400 hover:text-gray-600 transition-colors"><i className="far fa-image text-lg"></i></button>
                            <button className="bg-[#4880FF] hover:bg-[#3d70eb] text-white px-8 py-2.5 rounded-xl font-bold text-[13px] transition-all shadow-md shadow-blue-100">
                                Send
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
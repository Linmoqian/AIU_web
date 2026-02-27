import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { name, mobile, wechat, college, grade, gender, birth, majorClass, firstChoice, secondChoice, adjustable, intro } = data

    // 验证必填字段
    if (!name || !mobile || !college || !grade) {
      return NextResponse.json(
        { success: false, errMsg: '缺少必填字段：name/mobile/college/grade' },
        { status: 400 }
      )
    }

    // 使用 ON DUPLICATE KEY UPDATE（同 PHP 版本）
    await query(
      `INSERT INTO signup (name, mobile, wechat, college, grade, gender, birth, majorClass, firstChoice, secondChoice, adjustable, intro)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
       name=VALUES(name), wechat=VALUES(wechat), college=VALUES(college), grade=VALUES(grade),
       gender=VALUES(gender), birth=VALUES(birth), majorClass=VALUES(majorClass),
       firstChoice=VALUES(firstChoice), secondChoice=VALUES(secondChoice),
       adjustable=VALUES(adjustable), intro=VALUES(intro)`,
      [name, mobile, wechat || null, college, grade, gender || null, birth || null,
       majorClass || null, firstChoice || null, secondChoice || null,
       adjustable ? 1 : 0, intro || null]
    )

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { success: false, errMsg: error.message || '报名失败' },
      { status: 500 }
    )
  }
}

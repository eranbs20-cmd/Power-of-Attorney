// Blank document templates for sign.html. No client data lives here:
// every value arrives in the link fragment, in the order of `fields`.
// Coordinates are PDF points measured from the TOP of the page (y = baseline).
// al: 'c' centre in [x0,x1], 'r' right-aligned at x1. f: 'b' Heebo-Bold blue, 'r' Liberation regular black.
// auto:'date' fields are filled with the signing date on the client's device and are not sent in the link.
// fixed: constant text (not sent in the link). signed:true draws the field only on the signed copy.
// p: page index (default 0). white: [x0,y0,x1,y1] blanks out a printed placeholder before writing.
(function (root) {
  const T = {
    1: {
      key: 'yishuv', file: 'docs/yishuv.pdf', title: 'בקשה ליישוב סכסוך (טופס 1)',
      // fields with `ask` are filled by the client in sign.html ("פרטי הצד השני"); `join` is composed from other fields
      askTitle: 'פרטי הצד השני (המשיב)',
      fields: [
        { k: 'court', x0: 336, x1: 423, y: 73, s: 10 },
        { k: 'city', x0: 197, x1: 326, y: 73, s: 11 },
        { k: 'date', auto: 'date', x0: 72, x1: 133, y: 108, s: 10 },
        { k: 'a_first', x0: 450, x1: 523, y: 254 }, { k: 'a_last', x0: 377, x1: 450, y: 254 },
        { k: 'a_id', x0: 235, x1: 377, y: 254 }, { k: 'a_addr', x0: 73, x1: 235, y: 254 },
        { k: 'a_phone', x0: 377, x1: 523, y: 303 }, { k: 'a_fax', x0: 235, x1: 377, y: 303 }, { k: 'a_email', x0: 73, x1: 235, y: 303 },
        { k: 'l_first', x0: 450, x1: 523, y: 386 }, { k: 'l_last', x0: 377, x1: 450, y: 386 },
        { k: 'l_addr', x0: 186, x1: 377, y: 386 }, { k: 'l_phone', x0: 73, x1: 186, y: 386 },
        { k: 'l_fax', x0: 377, x1: 523, y: 435 }, { k: 'l_email', x0: 73, x1: 377, y: 435 },
        { k: 'r_first', x0: 450, x1: 523, y: 519, ask: 'שם פרטי', req: true }, { k: 'r_last', x0: 377, x1: 450, y: 519, ask: 'שם משפחה', req: true },
        { k: 'r_id', x0: 235, x1: 377, y: 519, ask: 'מספר תעודת זהות (אם ידוע)', num: true }, { k: 'r_addr', x0: 73, x1: 235, y: 519, ask: 'כתובת מגורים (רחוב, מספר, עיר)', req: true },
        { k: 'r_phone', x0: 377, x1: 523, y: 568, ask: 'טלפון נייד', req: true, tel: true }, { k: 'r_fax', x0: 235, x1: 377, y: 568 }, { k: 'r_email', x0: 73, x1: 235, y: 568, ask: 'דואר אלקטרוני (אם ידוע)' },
        { k: 'between', x0: 274, x1: 386, y: 606, s: 10.5, join: ['r_first', 'r_last'] },
      ],
      // "מחק את המיותר": keep "הורהו של ילדיי"
      strikes: [{ x0: 202.5, x1: 236.6, y: 602.3 }, { x0: 131.5, x1: 155.2, y: 602.3 }, { x0: 72, x1: 110.8, y: 602.3 }],
      checks: [{ x: 514.5, y: 683.5 }],
      sigs: [{ cx: 165, y: 731, w: 100, h: 40 }],
    },
    2: {
      key: 'aid', file: 'docs/aid.pdf', title: 'תצהיר זכאות לסיוע משפטי',
      fields: [
        { k: 'name', x1: 550, y: 140.5, s: 10.6, al: 'r', f: 'r' },
        { k: 'id', x0: 300, x1: 363, y: 140.5, s: 10.6, f: 'r' },
        { k: 'l2a', x1: 566, y: 209.5, s: 10.6, al: 'r', f: 'r' },
        { k: 'l2b', x1: 566, y: 223.5, s: 10.6, al: 'r', f: 'r' },
        { k: 'l2c', x1: 566, y: 238, s: 10.6, al: 'r', f: 'r' },
        { k: 'l3', x1: 566, y: 252, s: 10.6, al: 'r', f: 'r' },
        { k: 'name2', x1: 568, y: 426.5, s: 10.6, al: 'r', f: 'r' },
        { k: 'id2', x0: 275, x1: 339, y: 426, s: 10.6, f: 'r' },
        { k: 'date', auto: 'date', x0: 364, x1: 537, y: 692, s: 11 },
        // lawyer's confirmation, filled only once the client has signed
        { k: 'l_name', fixed: 'ערן בן שושן', signed: true, x0: 300, x1: 498, y: 411, s: 11 },
        { k: 'l_date1', auto: 'date', signed: true, x0: 106, x1: 196, y: 412, s: 10.5, white: [106, 400, 196, 416] },
        { k: 'l_date2', auto: 'date', signed: true, p: 1, x0: 364, x1: 537, y: 66, s: 11 },
      ],
      sigs: [{ cx: 161, y: 355, w: 110, h: 42 }, { cx: 161, y: 692, w: 110, h: 42 }],
      // lawyer stamp places (stamped at the office after the copy returns, never online): "חתימת עורך דין" and the waiver confirmation on page 2
      stamps: [{ cx: 161, y: 504, w: 95 }, { p: 1, cx: 142, y: 67, w: 90 }],
    },
    // ---- appendices (no signature). `appendix` = description on the cover page; letters (א', ב'...) follow link order.
    3: {
      key: 'ptor', file: 'docs/ptor.pdf', title: 'הודעה על פטור מאגרה', appendix: 'הודעת הסיוע המשפטי על פטור מאגרה',
      fields: [
        { k: 'fileno', x0: 54, y: 105, s: 10, al: 'l', f: 'r' },
        { k: 'hdate', x0: 54, y: 116.5, s: 10, al: 'l', f: 'r' },
        { k: 'ldate', x0: 54, y: 128.5, s: 10, al: 'l', f: 'r' },
        { k: 'name', x1: 372, y: 360.5, s: 10, al: 'r', f: 'r' },
        { k: 'id', x1: 302.5, y: 360.5, s: 9.6, al: 'r', f: 'r' },
      ],
      sigs: [],
    },
    4: {
      key: 'minui', file: 'docs/minui.pdf', title: 'כתב מינוי בגישה ישירה', appendix: 'כתב מינוי להענקת שירות משפטי בגישה ישירה',
      fields: [
        { k: 'fileno', x0: 54, y: 105, s: 10, al: 'l', f: 'r' },
        { k: 'hdate', x0: 54, y: 116.5, s: 10, al: 'l', f: 'r' },
        { k: 'ldate', x0: 54, y: 128.5, s: 10, al: 'l', f: 'r' },
        { k: 'name', x1: 313, y: 316.5, s: 10, al: 'r', f: 'r' },
        { k: 'id', x1: 293, y: 330.5, s: 10, al: 'r', f: 'r' },
        { k: 'addr', x1: 371, y: 346.5, s: 10, al: 'r', f: 'r' },
        { k: 'phone', x1: 311, y: 360.5, s: 10, al: 'r', f: 'r' },
        { k: 'subject', x1: 536, y: 499.5, s: 10, al: 'r', f: 'r' },
        { k: 'signer', x1: 217, y: 690.5, s: 10, al: 'r', f: 'r' },
        { k: 'aid_lawyer', x1: 351, y: 725.5, s: 10, al: 'r', f: 'r' },
      ],
      sigs: [],
    },
    5: {
      key: 'tz', file: null, title: 'צילום תעודת זהות', appendix: 'צילום תעודת זהות של המבקשת, כולל ספח',
      idPhoto: true, fields: [], sigs: [],
    },
    // ---- power of attorney (same layout as poa.html / base.pdf). Signature + lawyer stamp only on the signed copy.
    6: {
      key: 'poa', file: 'docs/poa.pdf', title: 'ייפוי כוח',
      fields: [
        { k: 'name', x0: 334, x1: 454, y: 101.68, s: 11, al: 'r' },
        { k: 'id', x0: 261, x1: 309, y: 101.68, s: 11, al: 'r' },
        { k: 'service', x0: 145, x1: 310, y: 114.68, s: 11, al: 'r' },
        { k: 'date', auto: 'date', x0: 316, x1: 364, y: 670.68, s: 11, al: 'r' },
      ],
      sigs: [{ cx: 458.75, y: 723.68, w: 88, h: 45 }],
      stamps: [{ cx: 171, y: 721.68, w: 95 }],
    },
    // ---- declaration + affidavit page of form 21 (genetic test / paternity). Blank page; values come from the link.
    7: {
      key: 'tazhir21', file: 'docs/tazhir21.pdf', title: 'הצהרה ותצהיר לבקשה לקביעת אבהות',
      fields: [
        { k: 'name', x1: 541.1, y: 150.6, s: 12, al: 'r', f: 'r' },
        { k: 'name2', x1: 449.0, y: 292.5, s: 12, al: 'r', f: 'r' },
        { k: 'id', x1: 333.3, y: 292.5, s: 12, al: 'r', f: 'r' },
        { k: 'date', auto: 'date', x1: 461.6, y: 420.0, s: 12, al: 'r', f: 'r' },
        { k: 'l_date', auto: 'date', x1: 328.1, y: 501.2, s: 12, al: 'r', f: 'r' },
        { k: 'name3', x1: 532.5, y: 528.8, s: 12, al: 'r', f: 'r' },
        { k: 'id3', x1: 236.2, y: 528.8, s: 12, al: 'r', f: 'r' },
      ],
      sigs: [{ cx: 150, y: 199, w: 95, h: 38 }, { cx: 262, y: 401, w: 80, h: 27 }],
      stamps: [{ cx: 149, y: 612.6, w: 87 }],
    },
    // ---- a complete, client-specific filing. The PDF is NOT in the repo: it is stored encrypted next to the request
    // (docs/l/<sha256('d:'+token)[:8]>.bin, same key) and loaded as 'enc:doc'. `confirm` must be ticked before signing.
    8: {
      key: 'full21', file: 'enc:doc', encFile: true, title: 'בקשה לבדיקה גנטית ולפסק דין הצהרתי לאבהות, כולל נספחים',
      confirm: 'קראתי את כל המסמך, על כל עמודיו ונספחיו, ואני מאשרת שתוכנו נכון.',
      fields: [
        { k: 'name', hidden: true }, // greeting and file name only; the name is already printed in the document
        { k: 'date', auto: 'date', p: 6, x1: 461.6, y: 420.0, s: 12, al: 'r', f: 'r' },
        { k: 'l_date', auto: 'date', p: 6, x1: 328.1, y: 501.2, s: 12, al: 'r', f: 'r' },
        { k: 'c_line', fixed: 'המצהירה אישרה בחתימתה כי קראה את כל המסמך, על כל עמודיו ונספחיו, וכי תוכנו נכון.', signed: true,
          p: 6, x1: 559, y: 700, s: 10.5, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 6, cx: 150, y: 199, w: 95, h: 38 }, { p: 6, cx: 262, y: 401, w: 80, h: 27 }],
      stamps: [{ p: 6, cx: 149, y: 612.6, w: 87 }],
    },
    // ---- generic complete filing signed by a male declarant (same encrypted-file mechanism as 8).
    // Coordinates below fit an update notice (affidavit on page index 3). For another filing add a new code.
    9: {
      key: 'fullM', file: 'enc:doc', encFile: true, title: 'הודעת עדכון ורשימת מחלוקות, כולל תצהיר',
      confirm: 'קראתי את כל המסמך במלואו, על כל עמודיו, ואני מאשר שתוכן התצהיר נכון.',
      intro: 'זה המסמך המלא שיוגש לבית המשפט. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בתצהיר.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_line', fixed: 'המצהיר אישר, לפני חתימתו, כי קרא את כל המסמך במלואו, על כל עמודיו, וכי תוכן תצהירו נכון.', signed: true,
          p: 3, x1: 540, y: 690, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_label', fixed: 'תאריך החתימה הדיגיטלית:', signed: true, p: 3, x1: 540, y: 706, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_date', auto: 'date', signed: true, p: 3, x1: 413, y: 706, s: 10.5, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 3, cx: 162, y: 345, w: 95, h: 38 }],
    },
    // ---- complete filing signed by a female declarant: urgent-relief request (rabbinical court) with affidavit
    // on page index 4 (Letter) and official form 6 on page index 9 (A4). Same encrypted-file mechanism as 8.
    // Note: y is measured from the top of page 0 (Letter, 792pt) by sign-core, so the A4 signature uses 792-based y.
    10: {
      key: 'fullT', file: 'enc:doc', encFile: true, title: 'בקשה דחופה למתן סעד דחוף, כולל תצהיר וטופס 6',
      confirm: 'קראתי את כל המסמך במלואו, על כל עמודיו, ואני מאשרת שתוכן התצהיר נכון.',
      intro: 'זה המסמך המלא שיוגש לבית הדין. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, צלמי את תעודת הזהות כולל הספח בכפתור "צילום ת.ז", לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בתצהיר ובטופס 6.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_line', fixed: 'המצהירה אישרה, לפני חתימתה, כי קראה את כל המסמך במלואו, על כל עמודיו, וכי תוכן תצהירה נכון.', signed: true,
          p: 4, x1: 540, y: 640, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_label', fixed: 'תאריך החתימה הדיגיטלית:', signed: true, p: 4, x1: 540, y: 656, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_date', auto: 'date', signed: true, p: 4, x1: 413, y: 656, s: 10.5, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 4, cx: 162, y: 402, w: 95, h: 38 }, { p: 9, cx: 172, y: 300, w: 90, h: 34 }],
    },
    // ---- the legal-aid economic-eligibility affidavit exactly as issued for this client (attachAEM.pdf, Letter,
    // 2 pages, incl. sections 4-5). Stored encrypted like 8-10. Lawyer name/date/stamp appear only once signed.
    11: {
      key: 'aidF', file: 'enc:doc', encFile: true, title: 'תצהיר זכאות לסיוע משפטי',
      confirm: 'קראתי את התצהיר במלואו, ואני מאשרת שתוכנו נכון.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'date', auto: 'date', x0: 365, x1: 538, y: 747, s: 11 },
        { k: 'l_name', fixed: 'ערן בן שושן', signed: true, x0: 298, x1: 501, y: 467, s: 11 },
        { k: 'l_date1', auto: 'date', signed: true, x0: 107, x1: 195, y: 469, s: 10.5, white: [107, 458, 195, 473] },
        { k: 'l_date2', auto: 'date', signed: true, p: 1, x0: 365, x1: 538, y: 127, s: 11 },
      ],
      sigs: [{ cx: 160, y: 414, w: 110, h: 40 }, { cx: 160, y: 750, w: 110, h: 40 }],
      stamps: [{ cx: 160, y: 562, w: 95 }, { p: 1, cx: 142, y: 128, w: 90 }],
    },
    // ---- client fee agreement (Eran's own docx, Letter, 3 pages). Stored encrypted like 8-11. The signing date is
    // written on the "נערך ונחתם ביום" line only on the signed copy; the client's signature goes on page index 2.
    12: {
      key: 'feeF', file: 'enc:doc', encFile: true, title: 'הסכם שכר טרחה',
      confirm: 'קראתי את כל ההסכם, על כל עמודיו, ואני מסכימה לתנאיו.',
      intro: 'זה הסכם שכר הטרחה. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". תאריך החתימה ייכנס להסכם אוטומטית.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'date', auto: 'date', signed: true, x0: 318, x1: 438, y: 114.5, s: 11.5, f: 'r' },
      ],
      sigs: [{ p: 2, cx: 150, y: 352, w: 105, h: 40 }],
    },
    // ---- ID photos only (front + ספח), no signature: for replacing the ID appendix of documents already signed
    13: {
      key: 'idOnly', file: null, title: 'צילום תעודת זהות וספח', idPhoto: true, noSign: true,
      fields: [{ k: 'name', hidden: true }], sigs: [],
    },
    // ---- same as 11 (aidF) for an attachAEM.pdf whose top block sits ~29pt higher (signature label at y 387-404,
    // lawyer line at 428-444). Added for a client whose affidavit layout differed; 11 stays unchanged.
    14: {
      key: 'aidF2', file: 'enc:doc', encFile: true, title: 'תצהיר זכאות לסיוע משפטי',
      confirm: 'קראתי את התצהיר במלואו, ואני מאשרת שתוכנו נכון.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'date', auto: 'date', x0: 365, x1: 538, y: 733, s: 11 },
        { k: 'l_name', fixed: 'ערן בן שושן', signed: true, x0: 298, x1: 501, y: 438, s: 11 },
        { k: 'l_date1', auto: 'date', signed: true, x0: 107, x1: 195, y: 440, s: 10.5, white: [107, 428, 195, 444] },
        { k: 'l_date2', auto: 'date', signed: true, p: 1, x0: 365, x1: 538, y: 112, s: 11 },
      ],
      sigs: [{ cx: 160, y: 385, w: 110, h: 40 }, { cx: 160, y: 736, w: 110, h: 40 }],
      stamps: [{ cx: 160, y: 548, w: 95 }, { p: 1, cx: 142, y: 113, w: 90 }],
    },
    // ---- two-party agreement signed in sequence (parenting-time agreement, Letter, 3 pages, enc:doc).
    // Stage 1: the first party (male) signs; sign.html then builds a link for the second party that carries his
    // signature strokes + signing date, AES-GCM encrypted with the token key (#<token>.<payload>).
    // Stage 2: the second party (female) enters her ID number, signs, and only then the PDF with BOTH signatures
    // goes to the lawyer. `final` fields are drawn only on the completed copy. Values: name, name2 (greeting only).
    15: {
      key: 'agree2', file: 'enc:doc', encFile: true, title: 'הסכם הסדרי שהות', twoStep: true,
      askTitle: 'פרטייך להשלמה בהסכם',
      parties: [
        { k: 'name', g: 'm',
          intro: 'זה ההסכם המלא. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור ולחץ "חתימה". אחר כך לחץ "שלח ל{other} לחתימה" ובחר את {other} בוואטסאפ. אחרי שגם היא תחתום, ההסכם החתום יישלח לעורך הדין.',
          confirm: 'קראתי את כל ההסכם, על כל עמודיו, ואני מסכים לתנאיו.',
          sigs: [{ p: 1, cx: 407, y: 656, w: 112, h: 40 }], dateLine: { p: 1, cx: 407, y: 688 } },
        { k: 'name2', g: 'f',
          intro: '{other} כבר חתם על ההסכם. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), מלאי את מספר תעודת הזהות שלך ולחצי "שמור פרטים", סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין".',
          confirm: 'קראתי את כל ההסכם, על כל עמודיו, ואני מסכימה לתנאיו.',
          sigs: [{ p: 1, cx: 192, y: 656, w: 112, h: 40 }], dateLine: { p: 1, cx: 192, y: 688 } },
      ],
      fields: [
        { k: 'name', hidden: true }, { k: 'name2', hidden: true },
        { k: 'r_id', step: 2, ask: 'מספר תעודת הזהות שלך', req: true, num: true, x0: 297, x1: 369, y: 149.5, s: 11, f: 'r', white: [297, 141, 369, 153] },
        { k: 'date', auto: 'date', final: true, x0: 208, x1: 281, y: 94, s: 11, f: 'r', white: [208, 86, 281, 98] },
      ],
      sigs: [],
    },
    // ---- regular appointment letter (מינוי רגיל, not direct access) as an appendix: the office own PDF, stored
    // encrypted like 8-12 (enc:doc), so the appendix is identical to what the legal-aid office issued. No fields.
    16: {
      key: 'minuiF', file: 'enc:doc', encFile: true, title: 'כתב מינוי', appendix: 'כתב מינוי להענקת שירות משפטי',
      fields: [], sigs: [],
    },
    // ---- complete filing signed by a male declarant, affidavit on page index 8 (Letter, 9 pages): response
    // to a protection-order request. Same encrypted-file mechanism as 8-10; coordinates from pdftotext -bbox.
    17: {
      key: 'fullM9', file: 'enc:doc', encFile: true, title: 'תגובה לבקשה למתן צו הגנה, כולל תצהיר',
      confirm: 'קראתי את כל המסמך במלואו, על כל עמודיו, ואני מאשר שתוכן התצהיר נכון.',
      intro: 'זה המסמך המלא שיוגש לבית המשפט. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בתצהיר.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_line', fixed: 'המצהיר אישר, לפני חתימתו, כי קרא את כל המסמך במלואו, על כל עמודיו, וכי תוכן תצהירו נכון.', signed: true,
          p: 8, x1: 540, y: 714, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_label', fixed: 'תאריך החתימה הדיגיטלית:', signed: true, p: 8, x1: 540, y: 730, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_date', auto: 'date', signed: true, p: 8, x1: 413, y: 730, s: 10.5, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 8, cx: 162, y: 578, w: 95, h: 36 }],
    },
    // ---- same as 14 (aidF2) for a shorter attachAEM.pdf (sections 1-3 only): the top block sits ~29pt higher
    // (signature label at y 359-375, lawyer line at 399-416), the waiver signature at 695-711, page 2 at 69-86.
    18: {
      key: 'aidF3', file: 'enc:doc', encFile: true, title: 'תצהיר זכאות לסיוע משפטי',
      confirm: 'קראתי את התצהיר במלואו, ואני מאשרת שתוכנו נכון.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'date', auto: 'date', x0: 365, x1: 538, y: 690, s: 11 },
        { k: 'l_name', fixed: 'ערן בן שושן', signed: true, x0: 298, x1: 501, y: 409, s: 11 },
        { k: 'l_date1', auto: 'date', signed: true, x0: 107, x1: 195, y: 411, s: 10.5, white: [107, 399, 195, 415] },
        { k: 'l_date2', auto: 'date', signed: true, p: 1, x0: 365, x1: 538, y: 66, s: 11 },
      ],
      sigs: [{ cx: 160, y: 357, w: 110, h: 40 }, { cx: 160, y: 693, w: 110, h: 40 }],
      stamps: [{ cx: 160, y: 519, w: 95 }, { p: 1, cx: 142, y: 67, w: 90 }],
    },
    // ---- two witness affidavits of a female declarant, merged (Letter, 4 pages, 2 per affidavit, enc:doc).
    // She signs once; the signature goes on her line in both affidavits (pages 0 and 2). On the signed copy only,
    // the attestation date replaces the "ביום ____" blank (pages 1 and 3) and the lawyer stamp sits on his line.
    19: {
      key: 'aff2F', file: 'enc:doc', encFile: true, title: 'תצהיר עדות',
      confirm: 'קראתי את שני התצהירים במלואם, ואני מאשרת שתוכנם נכון.',
      intro: 'אלה שני תצהירים זהים, אחד לכל תיק בבית המשפט. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשני התצהירים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 1, x0: 395, x1: 445, y: 118.5, s: 11, f: 'r', white: [394, 107.5, 446, 121.5] },
        { k: 'l_date2', auto: 'date', signed: true, p: 3, x0: 395, x1: 445, y: 118.5, s: 11, f: 'r', white: [394, 107.5, 446, 121.5] },
      ],
      sigs: [{ p: 0, cx: 162, y: 645, w: 100, h: 38 }, { p: 2, cx: 162, y: 645, w: 100, h: 38 }],
      stamps: [{ p: 1, cx: 162, y: 195.5, w: 95 }, { p: 3, cx: 162, y: 195.5, w: 95 }],
    },
    // ---- same as 11 (aidF) for an attachAEM.pdf whose page-1 block sits ~28pt lower (applicant line 445, lawyer
    // line 592.5) and whose waiver signature/date lines moved to the top of page 2 (lines 50.5 and 155.5).
    20: {
      key: 'aidF4', file: 'enc:doc', encFile: true, title: 'תצהיר זכאות לסיוע משפטי',
      confirm: 'קראתי את התצהיר במלואו, ואני מאשרת שתוכנו נכון.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'date', auto: 'date', p: 1, x0: 365, x1: 538, y: 45, s: 11 },
        { k: 'l_name', fixed: 'ערן בן שושן', signed: true, x0: 298, x1: 501, y: 494.5, s: 11 },
        { k: 'l_date1', auto: 'date', signed: true, x0: 107, x1: 195, y: 496.5, s: 10.5, white: [107, 485.5, 195, 500.5] },
        { k: 'l_date2', auto: 'date', signed: true, p: 1, x0: 365, x1: 538, y: 152.5, s: 11 },
      ],
      sigs: [{ cx: 160, y: 443, w: 110, h: 40 }, { p: 1, cx: 160, y: 48, w: 110, h: 40 }],
      stamps: [{ cx: 160, y: 590.5, w: 95 }, { p: 1, cx: 142, y: 153.5, w: 90 }],
    },
    // ---- two statements of defence of a male defendant, merged without appendices (Letter, 21 pages, enc:doc);
    // each ends with his affidavit (page index 10 and 20). He signs once; the signature goes on both affidavits.
    // Signed copy only: the attestation date replaces "ביום ____" and the lawyer stamp sits on his line.
    21: {
      key: 'def2M', file: 'enc:doc', encFile: true, title: 'כתבי הגנה ותצהירים',
      confirm: 'קראתי את שני כתבי ההגנה במלואם, על כל עמודיהם, ואני מאשר שתוכן התצהירים נכון.',
      intro: 'אלה שני כתבי ההגנה שיוגשו לבית המשפט, ובסוף כל אחד מהם התצהיר שלך. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשני התצהירים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 10, x0: 392, x1: 442, y: 379.5, s: 11, f: 'r', white: [391, 368.5, 443, 382.5] },
        { k: 'l_date2', auto: 'date', signed: true, p: 20, x0: 392, x1: 442, y: 379.5, s: 11, f: 'r', white: [391, 368.5, 443, 382.5] },
      ],
      sigs: [{ p: 10, cx: 162, y: 303, w: 100, h: 38 }, { p: 20, cx: 162, y: 303, w: 100, h: 38 }],
      stamps: [{ p: 10, cx: 162, y: 456.5, w: 95 }, { p: 20, cx: 162, y: 456.5, w: 95 }],
    },
    // ---- agreed motion to give the parties' agreement the force of a judgment (rabbinical court, Letter, 2 pages,
    // enc:doc). The female applicant signs on her line on page index 1 (right side, line at y≈397); on the signed copy
    // a read-and-agree confirmation line and the signing date are written under her name.
    22: {
      key: 'agreeF', file: 'enc:doc', encFile: true, title: 'בקשה מוסכמת למתן תוקף של פסק דין להסכמות הצדדים',
      confirm: 'קראתי את כל ההסכם במלואו, על כל עמודיו, ואני מאשרת שאני מסכימה לכל האמור בו.',
      intro: 'זו הבקשה המוסכמת עם ההסכמות שלכם, כפי שתוגש לבית הדין. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור שקראת, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשורה שלך בעמוד 2.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_line', fixed: 'המבקשת אישרה, לפני חתימתה, כי קראה את כל ההסכם במלואו וכי היא מסכימה לכל האמור בו.', signed: true,
          p: 1, x1: 540, y: 432, s: 10, al: 'r', f: 'r' },
        { k: 'c_label', fixed: 'תאריך החתימה הדיגיטלית:', signed: true, p: 1, x1: 540, y: 447, s: 10, al: 'r', f: 'r' },
        { k: 'c_date', auto: 'date', signed: true, p: 1, x1: 420, y: 447, s: 10, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 1, cx: 494.6, y: 396, w: 100, h: 38 }],
    },
    // ---- read-only draft for a male client (enc:doc): no signature, no fields; shown for reading and comments only.
    23: {
      key: 'readM', file: 'enc:doc', encFile: true, title: 'טיוטה לקריאה', noSign: true,
      confirm: 'קראתי את הטיוטה במלואה, על כל עמודיה.',
      intro: 'זו טיוטה לקריאה בלבד, ואין צורך לחתום עליה. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). הערות ותשובות לשאלות שלי שלח לי ישירות בוואטסאפ.',
      fields: [{ k: 'name', hidden: true }],
      sigs: [],
    },
    // ---- rabbinical-court maintenance filings for a female client (enc:doc, 35 pages): pages 0-14 = urgent request to
    // extend interim maintenance (Letter; affidavit on page 3), pages 15-34 = counterclaim package (A4 form 305-016-05
    // signature on page 17; maintenance particulars affidavit on page 34). Template y values are relative to page 0
    // height (792); A4 pages are offset by -50. Lawyer stamp/dates appear only on the signed copy.
    24: {
      key: 'rbcMz', file: 'enc:doc', encFile: true, title: 'בקשה דחופה להארכת מזונות ותביעה שכנגד',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהירים נכון.',
      intro: 'אלה המסמכים שיוגשו לבית הדין הרבני: הבקשה הדחופה להארכת המזונות הזמניים, והתביעה שכנגד להגדלת המזונות עם הרצאת הפרטים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בכל המקומות הנדרשים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 3, x0: 256, x1: 312, y: 353, s: 10.5, f: 'r', white: [253, 342, 315, 356] },
        { k: 'c_date1', auto: 'date', signed: true, p: 34, x0: 349, x1: 485, y: 347, s: 10.5, f: 'r' },
        { k: 'l_date2', auto: 'date', signed: true, p: 34, x0: 107, x1: 191, y: 466, s: 10, f: 'r', white: [104, 455, 194, 469] },
        { k: 'l_date3', auto: 'date', signed: true, p: 34, x0: 412, x1: 512, y: 594, s: 10.5, f: 'r' },
      ],
      sigs: [{ p: 3, cx: 162, y: 290, w: 100, h: 38 }, { p: 17, cx: 104, y: 617, w: 90, h: 34 }, { p: 34, cx: 176, y: 349, w: 100, h: 36 }],
      stamps: [{ p: 3, cx: 162, y: 438, w: 68 }, { p: 34, cx: 143, y: 601, w: 68 }],
    },
    // ---- rabbinical-court custody filings for a female client (enc:doc, 45 pages): pages 0-8 = urgent request (A4 form
    // 307-023-03 signature on page 1; Letter affidavit on page 8), pages 9-44 = custody claim (A4 form 305-016-05
    // signature on page 11). Template y values are relative to page 0 height (842); Letter pages are offset by +50.
    25: {
      key: 'rbcCu', file: 'enc:doc', encFile: true, title: 'תביעת החזקת קטינים ובקשה דחופה',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהיר נכון.',
      intro: 'אלה המסמכים שיוגשו לבית הדין הרבני בעניין הילדים: הבקשה הדחופה עם התצהיר שלך, והתביעה עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בכל המקומות הנדרשים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_date1', auto: 'date', signed: true, p: 8, x0: 445, x1: 501, y: 399, s: 10.5, f: 'r', white: [442, 388, 504, 402] },
        { k: 'l_date1', auto: 'date', signed: true, p: 8, x0: 191, x1: 247, y: 475, s: 10.5, f: 'r', white: [188, 464, 250, 478] },
      ],
      sigs: [{ p: 1, cx: 105, y: 618, w: 90, h: 34 }, { p: 8, cx: 162, y: 358, w: 100, h: 38 }, { p: 11, cx: 104, y: 667, w: 90, h: 34 }],
      stamps: [{ p: 8, cx: 162, y: 560, w: 68 }],
    },
    // ---- applicants' position (family court, Letter, 3 pages, enc:doc) signed by a male declarant: the affidavit is on
    // page index 2 (declarant line at y≈339). Signed copy only: the attestation date replaces "ביום ____" and the lawyer
    // stamp sits on his line (y≈519).
    26: {
      key: 'amdaM', file: 'enc:doc', encFile: true, title: 'עמדה לבית המשפט, כולל תצהיר',
      confirm: 'קראתי את כל המסמך במלואו, על כל עמודיו, ואני מאשר שתוכן התצהיר נכון.',
      intro: 'זה המסמך המלא שיוגש לבית המשפט. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בתצהיר.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 2, x0: 197, x1: 266, y: 428.5, s: 11, f: 'r', white: [196, 418, 267, 432] },
      ],
      sigs: [{ p: 2, cx: 162, y: 339, w: 100, h: 38 }],
      stamps: [{ p: 2, cx: 162, y: 519, w: 68 }],
    },
    // ---- same as 26 (amdaM) with a date blank to the right of the declarant's line (page index 2, x 450-520):
    // the signing date is written on it on the signed copy.
    27: {
      key: 'amdaM2', file: 'enc:doc', encFile: true, title: 'עמדה לבית המשפט, כולל תצהיר',
      confirm: 'קראתי את כל המסמך במלואו, על כל עמודיו, ואני מאשר שתוכן התצהיר נכון.',
      intro: 'זה המסמך המלא שיוגש לבית המשפט. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה ותאריך החתימה ייכנסו בתצהיר.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_date', auto: 'date', signed: true, p: 2, x0: 450, x1: 520, y: 336, s: 11, f: 'r' },
        { k: 'l_date1', auto: 'date', signed: true, p: 2, x0: 197, x1: 266, y: 428.5, s: 11, f: 'r', white: [196, 418, 267, 432] },
      ],
      sigs: [{ p: 2, cx: 162, y: 339, w: 100, h: 38 }],
      stamps: [{ p: 2, cx: 162, y: 519, w: 68 }],
    },
    // ---- 28: as 21 (def2M) for the final versions of 11.11.2026: A = pages 0-19 (affidavit p19), B = pages 20-37 (affidavit p37).
    28: {
      key: 'def3M', file: 'enc:doc', encFile: true, title: 'כתבי הגנה ותצהירים',
      confirm: 'קראתי את שני כתבי ההגנה במלואם, על כל עמודיהם, ואני מאשר שתוכן התצהירים נכון.',
      intro: 'אלה שני כתבי ההגנה בגרסתם הסופית, כפי שיוגשו לבית המשפט, ובסוף כל אחד מהם התצהיר שלך. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשני התצהירים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 19, x0: 392, x1: 442, y: 379.5, s: 11, f: 'r', white: [391, 368.5, 443, 382.5] },
        { k: 'l_date2', auto: 'date', signed: true, p: 37, x0: 392, x1: 442, y: 379.5, s: 11, f: 'r', white: [391, 368.5, 443, 382.5] },
      ],
      sigs: [{ p: 19, cx: 162, y: 303, w: 100, h: 38 }, { p: 37, cx: 162, y: 303, w: 100, h: 38 }],
      stamps: [{ p: 19, cx: 162, y: 456.5, w: 95 }, { p: 37, cx: 162, y: 456.5, w: 95 }],
    },
    // ---- 29: as 28 after the plaintiff-exhibit annexes were added (13.11.2026): A = pages 0-19 (affidavit p19), B = pages 20-38 (affidavit p38).
    29: {
      key: 'def4M', file: 'enc:doc', encFile: true, title: 'כתבי הגנה ותצהירים',
      confirm: 'קראתי את שני כתבי ההגנה במלואם, על כל עמודיהם, ואני מאשר שתוכן התצהירים נכון.',
      intro: 'אלה שני כתבי ההגנה בגרסתם הסופית, כפי שיוגשו לבית המשפט, ובסוף כל אחד מהם התצהיר שלך. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשני התצהירים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 19, x0: 392, x1: 442, y: 379.5, s: 11, f: 'r', white: [391, 368.5, 443, 382.5] },
        { k: 'l_date2', auto: 'date', signed: true, p: 38, x0: 392, x1: 442, y: 379.5, s: 11, f: 'r', white: [391, 368.5, 443, 382.5] },
      ],
      sigs: [{ p: 19, cx: 162, y: 303, w: 100, h: 38 }, { p: 38, cx: 162, y: 303, w: 100, h: 38 }],
      stamps: [{ p: 19, cx: 162, y: 456.5, w: 95 }, { p: 38, cx: 162, y: 456.5, w: 95 }],
    },
    // ---- AI tools consent (Bar ethics opinion 60/24, s.43.2). Blank page with the office letterhead; name + ID from the link.
    30: {
      key: 'aiConsent', file: 'docs/ai-consent.pdf', title: 'הסכמה לשימוש בכלי בינה מלאכותית',
      fields: [
        { k: 'name', x0: 302, x1: 478, y: 190.5, s: 12, al: 'c', f: 'r' },
        { k: 'id', x0: 167, x1: 269, y: 190.5, s: 12, al: 'c', f: 'r' },
        { k: 'date', auto: 'date', x0: 382, x1: 490, y: 539.5, s: 12, al: 'c', f: 'r' },
      ],
      sigs: [{ cx: 143, y: 541, w: 110, h: 40 }],
    },
    // ---- 31: final defences for filing (15.11.2026, A4): A body p0-12 (affidavit p12) + Form 3 p13-15 (date p13, signature p15);
    //      B body p16-27 (affidavit p27) + Form 3 p28-30 (date p28, signature p30).
    31: {
      key: 'def5M', file: 'enc:doc', encFile: true, title: 'כתבי הגנה, תצהירים והרצאות פרטים',
      confirm: 'קראתי את שני כתבי ההגנה ואת שתי הרצאות הפרטים במלואם, על כל עמודיהם, ואני מאשר שתוכן התצהירים והפרטים נכון.',
      intro: 'אלה שני כתבי ההגנה בגרסתם הסופית, כפי שיוגשו לבית המשפט. בסוף כל כתב הגנה התצהיר שלך, ואחריו הרצאת הפרטים (טופס 3). קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשני התצהירים ובשתי הרצאות הפרטים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 12, x0: 381, x1: 430.5, y: 396.4, s: 11, f: 'r', white: [380, 385.4, 431.5, 399.4] },
        { k: 'l_date2', auto: 'date', signed: true, p: 27, x0: 381, x1: 430.5, y: 396.4, s: 11, f: 'r', white: [380, 385.4, 431.5, 399.4] },
        { k: 'f_date1', auto: 'date', signed: true, p: 13, x0: 428, x1: 488, y: 82, s: 11, f: 'r', white: [427, 71, 489, 85] },
        { k: 'f_date2', auto: 'date', signed: true, p: 28, x0: 428, x1: 488, y: 82, s: 11, f: 'r', white: [427, 71, 489, 85] },
      ],
      sigs: [{ p: 12, cx: 153.7, y: 319.9, w: 100, h: 38 }, { p: 15, cx: 153.7, y: 545.9, w: 100, h: 38 }, { p: 27, cx: 153.7, y: 319.9, w: 100, h: 38 }, { p: 30, cx: 153.7, y: 545.9, w: 100, h: 38 }],
      stamps: [{ p: 12, cx: 153.7, y: 473.4, w: 95 }, { p: 27, cx: 153.7, y: 473.4, w: 95 }],
    },
    // ---- 32: single defence for its own signature (15.11.2026, A4): body p0-12 (affidavit p12) + Form 3 p13-15 (date p13, signature p15).
    32: {
      key: 'defPropM', file: 'enc:doc', encFile: true, title: 'כתב הגנה בתביעה הרכושית, תצהיר והרצאת פרטים',
      confirm: 'קראתי את כתב ההגנה בתביעה הרכושית ואת הרצאת הפרטים במלואם, על כל עמודיהם. אני מאשר שכל העובדות בהם נכונות. ידוע לי שאני חותם על תצהיר, ושאם לא אומר את האמת אהיה צפוי לעונשים הקבועים בחוק.',
      intro: 'זה כתב ההגנה בתביעה הרכושית, בגרסתו הסופית כפי שיוגש לבית המשפט. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). החתימה שלך תיכנס בשני מקומות בלבד: בתצהיר שבסוף כתב ההגנה, בעמוד 13, ובסוף הרצאת הפרטים (טופס 3), בעמוד 16. בתצהיר אתה מצהיר שכל מה שכתוב בכתב ההגנה נכון. אחרי הקריאה סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date', auto: 'date', signed: true, p: 12, x0: 381, x1: 430.5, y: 396.4, s: 11, f: 'r', white: [380, 385.4, 431.5, 399.4] },
        { k: 'f_date', auto: 'date', signed: true, p: 13, x0: 428, x1: 488, y: 82, s: 11, f: 'r', white: [427, 71, 489, 85] },
      ],
      sigs: [{ p: 12, cx: 153.7, y: 319.9, w: 100, h: 38 }, { p: 15, cx: 153.7, y: 545.9, w: 100, h: 38 }],
      stamps: [{ p: 12, cx: 153.7, y: 473.4, w: 95 }],
    },
    // ---- 33: single defence for its own signature (15.11.2026, A4): body p0-11 (affidavit p11) + Form 3 p12-14 (date p12, signature p14).
    33: {
      key: 'defCompM', file: 'enc:doc', encFile: true, title: 'כתב הגנה בתביעת הפיצוי הכספי, תצהיר והרצאת פרטים',
      confirm: 'קראתי את כתב ההגנה בתביעת הפיצוי הכספי ואת הרצאת הפרטים במלואם, על כל עמודיהם. אני מאשר שכל העובדות בהם נכונות. ידוע לי שאני חותם על תצהיר, ושאם לא אומר את האמת אהיה צפוי לעונשים הקבועים בחוק.',
      intro: 'זה כתב ההגנה בתביעת הפיצוי הכספי, בגרסתו הסופית כפי שיוגש לבית המשפט. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). החתימה שלך תיכנס בשני מקומות בלבד: בתצהיר שבסוף כתב ההגנה, בעמוד 12, ובסוף הרצאת הפרטים (טופס 3), בעמוד 15. בתצהיר אתה מצהיר שכל מה שכתוב בכתב ההגנה נכון. אחרי הקריאה סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date', auto: 'date', signed: true, p: 11, x0: 381, x1: 430.5, y: 396.4, s: 11, f: 'r', white: [380, 385.4, 431.5, 399.4] },
        { k: 'f_date', auto: 'date', signed: true, p: 12, x0: 428, x1: 488, y: 82, s: 11, f: 'r', white: [427, 71, 489, 85] },
      ],
      sigs: [{ p: 11, cx: 153.7, y: 319.9, w: 100, h: 38 }, { p: 14, cx: 153.7, y: 545.9, w: 100, h: 38 }],
      stamps: [{ p: 11, cx: 153.7, y: 473.4, w: 95 }],
    },
    // ---- v2 (15.11.2026) rabbinical maintenance package, 80 pages: 0-15 urgent extension request (Letter; affidavit p4),
    // 16-79 counterclaim package (A4 form 305 signature p18; disclosure affidavit p78). y relative to page 0 (792); A4 -50.
    34: {
      key: 'rbcMz2', file: 'enc:doc', encFile: true, title: 'בקשה דחופה להארכת מזונות ותביעה שכנגד',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהירים נכון.',
      intro: 'אלה המסמכים שיוגשו: הבקשה הדחופה להארכת המזונות, והתביעה שכנגד להגדלת המזונות עם הרצאת הפרטים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בכל המקומות הנדרשים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 4, x0: 256, x1: 312, y: 353, s: 10.5, f: 'r', white: [253, 342, 315, 356] },
        { k: 'c_date1', auto: 'date', signed: true, p: 78, x0: 349, x1: 485, y: 348, s: 10.5, f: 'r' },
        { k: 'l_date2', auto: 'date', signed: true, p: 78, x0: 107, x1: 191, y: 466, s: 10, f: 'r', white: [104, 455, 194, 469] },
        { k: 'l_date3', auto: 'date', signed: true, p: 78, x0: 412, x1: 512, y: 595, s: 10.5, f: 'r' },
      ],
      sigs: [{ p: 4, cx: 162, y: 290, w: 100, h: 38 }, { p: 18, cx: 104, y: 617, w: 90, h: 34 }, { p: 78, cx: 176, y: 350, w: 100, h: 36 }],
      stamps: [{ p: 4, cx: 162, y: 438, w: 68 }, { p: 78, cx: 143, y: 601, w: 68 }],
    },
    // ---- v2 custody package, 52 pages: 0-11 urgent request (A4 form 307 sig p1; Letter affidavit p11), 12-51 claim
    // (A4 form 305 sig p14). y relative to page 0 (842); Letter +50.
    35: {
      key: 'rbcCu2', file: 'enc:doc', encFile: true, title: 'תביעת החזקת קטינים ובקשה דחופה',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהיר נכון.',
      intro: 'אלה המסמכים שיוגשו: הבקשה הדחופה בעניין הילדים עם התצהיר שלך, והתביעה עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בכל המקומות הנדרשים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_date1', auto: 'date', signed: true, p: 11, x0: 445, x1: 501, y: 548, s: 10.5, f: 'r', white: [442, 536, 504, 551] },
        { k: 'l_date1', auto: 'date', signed: true, p: 11, x0: 191, x1: 247, y: 624, s: 10.5, f: 'r', white: [188, 612, 250, 627] },
      ],
      sigs: [{ p: 1, cx: 105, y: 618, w: 90, h: 34 }, { p: 11, cx: 162, y: 507, w: 100, h: 38 }, { p: 14, cx: 104, y: 667, w: 90, h: 34 }],
      stamps: [{ p: 11, cx: 162, y: 709, w: 68 }],
    },
    // ---- enforcement-office response to a debtor's "paid" claim, 21 pages Letter: response sig p2, affidavit sig p3,
    // attestation p4.
    36: {
      key: 'hlpPr', file: 'enc:doc', encFile: true, title: 'תגובה לבקשת "פרעתי" בהוצאה לפועל',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהיר נכון.',
      intro: 'אלה המסמכים שיוגשו: התגובה לבקשת "פרעתי" בהוצאה לפועל, עם התצהיר והנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בכל המקומות הנדרשים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 4, x0: 252, x1: 308, y: 106, s: 10.5, f: 'r', white: [249, 94, 311, 108] },
      ],
      sigs: [{ p: 2, cx: 162, y: 596, w: 100, h: 38 }, { p: 3, cx: 162, y: 592, w: 100, h: 38 }],
      stamps: [{ p: 4, cx: 162, y: 191, w: 68 }],
    },
    // ---- enforcement-office response, counsel-signed version (15.11.2026), 21 pages Letter: affidavit sig p3, attestation p4.
    37: {
      key: 'hlpPr2', file: 'enc:doc', encFile: true, title: 'תצהיר לתגובה לבקשת "פרעתי" בהוצאה לפועל',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהיר נכון.',
      intro: 'אלה המסמכים: ייפוי הכוח לעו"ד ערן בן שושן לתיק ההוצאה לפועל, והתגובה לבקשת "פרעתי" עם התצהיר שלך. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בכל המקומות הנדרשים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 4, x0: 252, x1: 308, y: 106, s: 10.5, f: 'r', white: [249, 94, 311, 108] },
      ],
      sigs: [{ p: 3, cx: 162, y: 592, w: 100, h: 38 }],
      stamps: [{ p: 4, cx: 162, y: 191, w: 68 }],
    },
    // ---- 38: defence WITH all annexes (16.11.2026, A4): body p0-12 (affidavit p12) + annexes p13-58 + Form 3 p59-61.
    38: {
      key: 'defPropA', file: 'enc:doc', encFile: true, title: 'כתב הגנה בתביעה הרכושית, תצהיר, נספחים והרצאת פרטים',
      confirm: 'קראתי את כתב ההגנה בתביעה הרכושית, את כל הנספחים ואת הרצאת הפרטים במלואם, על כל עמודיהם. אני מאשר שכל העובדות בהם נכונות. ידוע לי שאני חותם על תצהיר, ושאם לא אומר את האמת אהיה צפוי לעונשים הקבועים בחוק.',
      intro: 'זה כתב ההגנה בתביעה הרכושית, בגרסתו הסופית כפי שיוגש לבית המשפט, יחד עם כל 12 הנספחים שמצורפים אליו והרצאת הפרטים (טופס 3). קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). כתב ההגנה בעמודים 1 עד 13, הנספחים בעמודים 14 עד 59, והרצאת הפרטים בעמודים 60 עד 62. החתימה שלך תיכנס בשני מקומות בלבד: בתצהיר שבסוף כתב ההגנה, בעמוד 13, ובסוף הרצאת הפרטים, בעמוד 62. בתצהיר אתה מצהיר שכל מה שכתוב בכתב ההגנה נכון. אחרי הקריאה סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date', auto: 'date', signed: true, p: 12, x0: 381, x1: 430.5, y: 396.4, s: 11, f: 'r', white: [380, 385.4, 431.5, 399.4] },
        { k: 'f_date', auto: 'date', signed: true, p: 59, x0: 428, x1: 488, y: 82, s: 11, f: 'r', white: [427, 71, 489, 85] },
      ],
      sigs: [{ p: 12, cx: 153.7, y: 319.9, w: 100, h: 38 }, { p: 61, cx: 153.7, y: 545.9, w: 100, h: 38 }],
      stamps: [{ p: 12, cx: 153.7, y: 473.4, w: 95 }],
    },
    // ---- 39: defence WITH all annexes (16.11.2026, A4): body p0-12 (affidavit p12) + annexes p13-56 + Form 3 p57-59.
    39: {
      key: 'defCompA', file: 'enc:doc', encFile: true, title: 'כתב הגנה בתביעת הפיצוי הכספי, תצהיר, נספחים והרצאת פרטים',
      confirm: 'קראתי את כתב ההגנה בתביעת הפיצוי הכספי, את כל הנספחים ואת הרצאת הפרטים במלואם, על כל עמודיהם. אני מאשר שכל העובדות בהם נכונות. ידוע לי שאני חותם על תצהיר, ושאם לא אומר את האמת אהיה צפוי לעונשים הקבועים בחוק.',
      intro: 'זה כתב ההגנה בתביעת הפיצוי הכספי, בגרסתו הסופית כפי שיוגש לבית המשפט, יחד עם כל 11 הנספחים שמצורפים אליו והרצאת הפרטים (טופס 3). קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). כתב ההגנה בעמודים 1 עד 13, הנספחים בעמודים 14 עד 57, והרצאת הפרטים בעמודים 58 עד 60. החתימה שלך תיכנס בשני מקומות בלבד: בתצהיר שבסוף כתב ההגנה, בעמוד 13, ובסוף הרצאת הפרטים, בעמוד 60. בתצהיר אתה מצהיר שכל מה שכתוב בכתב ההגנה נכון. אחרי הקריאה סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date', auto: 'date', signed: true, p: 12, x0: 381, x1: 430.5, y: 396.4, s: 11, f: 'r', white: [380, 385.4, 431.5, 399.4] },
        { k: 'f_date', auto: 'date', signed: true, p: 57, x0: 428, x1: 488, y: 82, s: 11, f: 'r', white: [427, 71, 489, 85] },
      ],
      sigs: [{ p: 12, cx: 153.7, y: 319.9, w: 100, h: 38 }, { p: 59, cx: 153.7, y: 545.9, w: 100, h: 38 }],
      stamps: [{ p: 12, cx: 153.7, y: 473.4, w: 95 }],
    },
    // ---- 40: FINAL defence with all annexes (16.11.2026, A4): body p0-13 (affidavit p13) + annexes p14-79 + Form 3 p80-82.
    40: {
      key: 'defPropF', file: 'enc:doc', encFile: true, title: 'כתב הגנה בתביעה הרכושית, תצהיר, נספחים והרצאת פרטים',
      confirm: 'קראתי את כתב ההגנה בתביעה הרכושית, את כל הנספחים ואת הרצאת הפרטים במלואם, על כל עמודיהם. אני מאשר שכל העובדות בהם נכונות. ידוע לי שאני חותם על תצהיר, ושאם לא אומר את האמת אהיה צפוי לעונשים הקבועים בחוק.',
      intro: 'זה כתב ההגנה בתביעה הרכושית, בגרסתו הסופית כפי שיוגש לבית המשפט, יחד עם כל 15 הנספחים שמצורפים אליו והרצאת הפרטים (טופס 3). קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). כתב ההגנה בעמודים 1 עד 14, הנספחים בעמודים 15 עד 80, והרצאת הפרטים בעמודים 81 עד 83. החתימה שלך תיכנס בשני מקומות בלבד: בתצהיר שבסוף כתב ההגנה, בעמוד 14, ובסוף הרצאת הפרטים, בעמוד 83. בתצהיר אתה מצהיר שכל מה שכתוב בכתב ההגנה נכון. אחרי הקריאה סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date', auto: 'date', signed: true, p: 13, x0: 381, x1: 430.5, y: 396.4, s: 11, f: 'r', white: [380, 385.4, 431.5, 399.4] },
        { k: 'f_date', auto: 'date', signed: true, p: 80, x0: 428, x1: 488, y: 82, s: 11, f: 'r', white: [427, 71, 489, 85] },
      ],
      sigs: [{ p: 13, cx: 153.7, y: 319.9, w: 100, h: 38 }, { p: 82, cx: 153.7, y: 545.9, w: 100, h: 38 }],
      stamps: [{ p: 13, cx: 153.7, y: 473.4, w: 95 }],
    },
    // ---- 41: FINAL defence with all annexes (16.11.2026, A4): body p0-13 (affidavit p13) + annexes p14-77 + Form 3 p78-80.
    41: {
      key: 'defCompF', file: 'enc:doc', encFile: true, title: 'כתב הגנה בתביעת הפיצוי הכספי, תצהיר, נספחים והרצאת פרטים',
      confirm: 'קראתי את כתב ההגנה בתביעת הפיצוי הכספי, את כל הנספחים ואת הרצאת הפרטים במלואם, על כל עמודיהם. אני מאשר שכל העובדות בהם נכונות. ידוע לי שאני חותם על תצהיר, ושאם לא אומר את האמת אהיה צפוי לעונשים הקבועים בחוק.',
      intro: 'זה כתב ההגנה בתביעת הפיצוי הכספי, בגרסתו הסופית כפי שיוגש לבית המשפט, יחד עם כל 14 הנספחים שמצורפים אליו והרצאת הפרטים (טופס 3). קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). כתב ההגנה בעמודים 1 עד 14, הנספחים בעמודים 15 עד 78, והרצאת הפרטים בעמודים 79 עד 81. החתימה שלך תיכנס בשני מקומות בלבד: בתצהיר שבסוף כתב ההגנה, בעמוד 14, ובסוף הרצאת הפרטים, בעמוד 81. בתצהיר אתה מצהיר שכל מה שכתוב בכתב ההגנה נכון. אחרי הקריאה סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date', auto: 'date', signed: true, p: 13, x0: 381, x1: 430.5, y: 396.4, s: 11, f: 'r', white: [380, 385.4, 431.5, 399.4] },
        { k: 'f_date', auto: 'date', signed: true, p: 78, x0: 428, x1: 488, y: 82, s: 11, f: 'r', white: [427, 71, 489, 85] },
      ],
      sigs: [{ p: 13, cx: 153.7, y: 319.9, w: 100, h: 38 }, { p: 80, cx: 153.7, y: 545.9, w: 100, h: 38 }],
      stamps: [{ p: 13, cx: 153.7, y: 473.4, w: 95 }],
    },
    // ---- 42: urgent motion to enforce the 11.11.2026 video-call decision (16.11.2026, Letter, 6 pages):
    // motion p0-3, the client's affidavit + lawyer certification p4, annex A (voice-message transcript) p5.
    42: {
      key: 'vidEnfM', file: 'enc:doc', encFile: true, title: 'בקשה דחופה לאכיפת ההחלטה בדבר שיחות הווידאו, כולל תצהיר',
      confirm: 'קראתי את כל המסמך במלואו, על כל עמודיו, ואני מאשר שתוכן התצהיר נכון. ידוע לי שאני חותם על תצהיר, ושאם לא אומר את האמת אהיה צפוי לעונשים הקבועים בחוק.',
      intro: 'זו הבקשה הדחופה לבית המשפט לאכיפת ההחלטה על שיחות הווידאו עם הילדים, כפי שתוגש. קרא את כל 6 העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). הבקשה בעמודים 1 עד 4, התצהיר שלך בעמוד 5, ובעמוד 6 תמליל ההודעה הקולית. החתימה שלך תיכנס רק בתצהיר, בעמוד 5. אחרי הקריאה סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_line', fixed: 'המצהיר אישר, לפני חתימתו, כי קרא את כל המסמך במלואו, על כל עמודיו, וכי תוכן תצהירו נכון.', signed: true,
          p: 4, x1: 540, y: 600, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_label', fixed: 'תאריך החתימה הדיגיטלית:', signed: true, p: 4, x1: 540, y: 616, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_date', auto: 'date', signed: true, p: 4, x1: 413, y: 616, s: 10.5, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 4, cx: 162, y: 369, w: 100, h: 38 }],
      stamps: [{ p: 4, cx: 162, y: 550, w: 95 }],
    },
    // ---- v4 custody package (17.11.2026), 59 pages: 0-12 urgent request (A4 form 307 sig p1; Letter affidavit p11-12),
    // 13-58 claim (A4 form 305 sig p15, form 4 p16). y relative to page 0 (842); Letter +50.
    43: {
      key: 'rbcCu4', file: 'enc:doc', encFile: true, title: 'תביעת החזקת קטינים ובקשה דחופה',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהיר וההודעה נכון.',
      intro: 'אלה המסמכים שיוגשו: הבקשה הדחופה בעניין הילדים עם התצהיר שלך (מתוקן לפי מה ששלחת), והתביעה עם הנספחים. נוסף טופס 4 של בית הדין (הודעה נלווית לתביעה). קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בכל המקומות הנדרשים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_date1', auto: 'date', signed: true, p: 11, x0: 445, x1: 501, y: 651.5, s: 10.5, f: 'r', white: [442, 639.5, 504, 654.5] },
        { k: 'l_date1', auto: 'date', signed: true, p: 12, x0: 191, x1: 247, y: 165.6, s: 10.5, f: 'r', white: [188, 153.5, 250, 168.5] },
        { k: 'c_date2', auto: 'date', signed: true, p: 16, x0: 372, x1: 494, y: 742, s: 10.5, f: 'r' },
      ],
      sigs: [{ p: 1, cx: 105, y: 618, w: 90, h: 34 }, { p: 11, cx: 162, y: 610.5, w: 100, h: 38 }, { p: 15, cx: 104, y: 667, w: 90, h: 34 },
        { p: 16, cx: 162, y: 745, w: 100, h: 36 }],
      stamps: [{ p: 12, cx: 162, y: 236.5, w: 68 }],
    },
    // ---- enforcement response, self-filed (17.11.2026), 28 pages Letter: response sig p3, affidavit sig p5, attestation p5.
    44: {
      key: 'hlpPr3', file: 'enc:doc', encFile: true, title: 'תגובה לבקשת "פרעתי" בהוצאה לפועל',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהיר נכון.',
      intro: 'זו התגובה המתוקנת לבקשת "פרעתי" בהוצאה לפועל, עם התצהיר שלך והנספחים, לפי מה ששלחת על החוב לעוגן. התגובה מוגשת בשמך. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בכל המקומות הנדרשים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_date1', auto: 'date', signed: true, p: 3, x0: 445, x1: 501, y: 331.5, s: 10.5, f: 'r', white: [442, 319.5, 504, 334.5] },
        { k: 'l_date1', auto: 'date', signed: true, p: 5, x0: 252, x1: 308, y: 178, s: 10.5, f: 'r', white: [249, 166, 311, 181] },
      ],
      sigs: [{ p: 3, cx: 162, y: 358, w: 100, h: 38 }, { p: 5, cx: 162, y: 115, w: 100, h: 38 }],
      stamps: [{ p: 5, cx: 162, y: 263, w: 68 }],
    },
    // ---- enforcement response, counsel-signed (17.11.2026), 28 pages Letter: client signs the affidavit only (p5), attestation p5.
    45: {
      key: 'hlpPr4', file: 'enc:doc', encFile: true, title: 'תצהיר לתגובה לבקשת "פרעתי" בהוצאה לפועל',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהיר נכון.',
      intro: 'זו התגובה לבקשת "פרעתי" בהוצאה לפועל, לפי מה ששלחת על החוב לעוגן. עו"ד ערן מגיש אותה בשמך, ואת חותמת רק על התצהיר. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס במקום הנדרש.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 5, x0: 252, x1: 308, y: 178, s: 10.5, f: 'r', white: [249, 166, 311, 181] },
      ],
      sigs: [{ p: 5, cx: 162, y: 115, w: 100, h: 38 }],
      stamps: [{ p: 5, cx: 162, y: 263, w: 68 }],
    },
    // ---- client-specific POA (custom wording, e.g. a second attorney), built from docs/poa.pdf and stored encrypted
    // like 8-12. Date, client signature and stamp at the same places as code 6.
    46: {
      key: 'poaF', file: 'enc:doc', encFile: true, title: 'ייפוי כוח',
      confirm: 'קראתי את ייפוי הכוח במלואו, ואני מאשר/ת את תוכנו.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'date', auto: 'date', x0: 316, x1: 364, y: 670.68, s: 11, al: 'r' },
      ],
      sigs: [{ cx: 458.75, y: 723.68, w: 88, h: 45 }],
      stamps: [{ cx: 171, y: 721.68, w: 95 }],
    },
    // ---- property claim (declaratory relief + resource balancing), 8 pages Letter: affidavit sig and attestation on p7.
    47: {
      key: 'claimF', file: 'enc:doc', encFile: true, title: 'כתב תביעה רכושית, כולל תצהיר',
      confirm: 'קראתי את כל כתב התביעה במלואו, על כל עמודיו, ואני מאשרת שתוכן התצהיר נכון.',
      intro: 'זה כתב התביעה המלא שיוגש לבית המשפט לענייני משפחה. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בתצהיר.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 7, x0: 252, x1: 316, y: 325.5, s: 10.5, f: 'r', white: [247, 314, 321, 329] },
      ],
      sigs: [{ p: 7, cx: 162, y: 250, w: 100, h: 38 }],
      stamps: [{ p: 7, cx: 162, y: 404, w: 68 }],
    },
    // ---- flight-compensation affidavit (FC-1121), A4, 42 pages incl. annexes; lawyer stamp + date already in the PDF.
    // Two separate links: 48 = main declarant (female) signs on p2 line 1; 49 = accompanying passenger (male) on p2 line 2.
    48: {
      key: 'flAffF', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה',
      confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
      intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס במקום של המצהירה הראשית.',
      fields: [{ k: 'name', hidden: true }],
      sigs: [{ p: 1, cx: 232.6, y: 484, w: 100, h: 30 }],
    },
    49: {
      key: 'flAffM2', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - חתימת נוסע נלווה',
      confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשר שתוכנו נכון.',
      intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס במקום של הנוסע הנלווה.',
      fields: [{ k: 'name', hidden: true }],
      sigs: [{ p: 1, cx: 232.6, y: 559, w: 100, h: 30 }],
    },
    // ---- same affidavit as 48/49, both signatures on ONE copy (two-step): the main declarant (female) signs first and
    // forwards a link to the accompanying passenger (male); the lawyer receives one PDF with both signatures.
    50: {
      key: 'flAff2', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה', twoStep: true,
      noun: 'התצהיר', nounTo: 'לתצהיר',
      hint2: 'קרא את התצהיר, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      parties: [
        { k: 'name', g: 'f',
          intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור ולחצי "חתימה". אחר כך לחצי "שלח ל{other} לחתימה" ובחרי את {other} בוואטסאפ. אחרי שגם הוא יחתום, התצהיר החתום יישלח לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          sigs: [{ p: 1, cx: 232.6, y: 484, w: 100, h: 30 }] },
        { k: 'name2', g: 'm',
          intro: '{other} כבר חתמה על התצהיר. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה שלך תיכנס במקום של הנוסע הנלווה.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשר שתוכנו נכון.',
          sigs: [{ p: 1, cx: 232.6, y: 559, w: 100, h: 30 }] },
      ],
      fields: [{ k: 'name', hidden: true }, { k: 'name2', hidden: true }],
      sigs: [],
    },
    // ---- maintenance claim (7 pages) + temporary maintenance request (4 pages), 11 pages Letter:
    // claim affidavit and attestation on p6, request affidavit and attestation on p10.
    51: {
      key: 'mezF', file: 'enc:doc', encFile: true, title: 'תביעת מזונות ובקשה למזונות זמניים, כולל תצהירים',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהירים נכון.',
      intro: 'אלה המסמכים שיוגשו לבית המשפט לענייני משפחה: תביעת המזונות והבקשה למזונות זמניים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשני התצהירים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 6, x0: 252, x1: 316, y: 343.5, s: 10.5, f: 'r', white: [247, 332, 321, 347] },
        { k: 'l_date2', auto: 'date', signed: true, p: 10, x0: 252, x1: 316, y: 442.5, s: 10.5, f: 'r', white: [247, 431, 321, 446] },
      ],
      sigs: [{ p: 6, cx: 162, y: 268, w: 100, h: 38 }, { p: 10, cx: 162, y: 367, w: 100, h: 38 }],
      stamps: [{ p: 6, cx: 162, y: 422, w: 68 }, { p: 10, cx: 162, y: 521, w: 68 }],
    },
    // ---- 52: same as 50 after adding section 9c (affidavit body now 3 pages; signature lines moved down on p2).
    52: {
      key: 'flAff3', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה', twoStep: true,
      noun: 'התצהיר', nounTo: 'לתצהיר',
      hint2: 'קרא את התצהיר, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      parties: [
        { k: 'name', g: 'f',
          intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור ולחצי "חתימה". אחר כך לחצי "שלח ל{other} לחתימה" ובחרי את {other} בוואטסאפ. אחרי שגם הוא יחתום, התצהיר החתום יישלח לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          sigs: [{ p: 1, cx: 232.6, y: 558, w: 100, h: 30 }] },
        { k: 'name2', g: 'm',
          intro: '{other} כבר חתמה על התצהיר. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה שלך תיכנס במקום של הנוסע הנלווה.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשר שתוכנו נכון.',
          sigs: [{ p: 1, cx: 232.6, y: 633, w: 100, h: 30 }] },
      ],
      fields: [{ k: 'name', hidden: true }, { k: 'name2', hidden: true }],
      sigs: [],
    },
    // ---- 53: flight-compensation affidavit (FC-1124), three signers on ONE copy (multi-step, N parties):
    // main declarant (female) -> first accompanying passenger (male) -> second accompanying passenger (male) -> lawyer.
    // Signature lines on p2 (index 1) at y 511.6 / 587 / 662.4; lawyer stamp + date already in the PDF.
    53: {
      key: 'flAff3p', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה', twoStep: true,
      noun: 'התצהיר', nounTo: 'לתצהיר',
      hint2: 'קרא את התצהיר, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      parties: [
        { k: 'name', g: 'f',
          intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור ולחצי "חתימה". אחר כך לחצי "שלח ל{next} לחתימה" ובחרי את {next} בוואטסאפ. אחרי שכל הנוסעים יחתמו, התצהיר החתום יישלח לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          sigs: [{ p: 1, cx: 232.6, y: 511.6, w: 100, h: 30 }] },
        { k: 'name2', g: 'm',
          hint: 'קרא את התצהיר, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח ל{next} לחתימה".',
          intro: '{prev} כבר חתמה על התצהיר. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור ולחץ "חתימה". אחר כך לחץ "שלח ל{next} לחתימה" ובחר את {next} בוואטסאפ. החתימה שלך תיכנס במקום של הנוסע הנלווה הראשון.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשר שתוכנו נכון.',
          sigs: [{ p: 1, cx: 232.6, y: 587, w: 100, h: 30 }] },
        { k: 'name3', g: 'm',
          intro: 'שאר הנוסעים כבר חתמו על התצהיר. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה שלך תיכנס במקום של הנוסע הנלווה השני.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשר שתוכנו נכון.',
          sigs: [{ p: 1, cx: 232.6, y: 662.4, w: 100, h: 30 }] },
      ],
      fields: [{ k: 'name', hidden: true }, { k: 'name2', hidden: true }, { k: 'name3', hidden: true }],
      sigs: [],
    },
    // ---- 54: family-court filing set (property claim + form 3 + maintenance claim + form 4 + temp request), one client signature
    // in 5 places; lawyer stamp + auto date on 4 attestations. Letter, 26 pages, enc:doc.
    54: {
      key: 'famSet', file: 'enc:doc', encFile: true, title: 'תביעה רכושית, תביעת מזונות, בקשה למזונות זמניים, טופס 3 וטופס 4',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהירים וההצהרות נכון.',
      intro: 'אלה המסמכים שיוגשו לבית המשפט לענייני משפחה: התביעה הרכושית על הדירה, טופס 3, תביעת המזונות, טופס 4 והבקשה למזונות זמניים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בכל התצהירים וההצהרות.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 8, x0: 252, x1: 316, y: 325.5, s: 10.5, f: 'r', white: [247, 314, 321, 329] },
        { k: 'l_date2', auto: 'date', signed: true, p: 17, x0: 252, x1: 316, y: 343.5, s: 10.5, f: 'r', white: [247, 332, 321, 347] },
        { k: 'l_date3', auto: 'date', signed: true, p: 21, x0: 223, x1: 281, y: 108.5, s: 10, f: 'r', white: [217, 97, 286, 112] },
        { k: 'l_date4', auto: 'date', signed: true, p: 25, x0: 252, x1: 316, y: 424.5, s: 10.5, f: 'r', white: [247, 413, 321, 428] },
      ],
      sigs: [{ p: 8, cx: 162, y: 250, w: 100, h: 38 }, { p: 10, cx: 162, y: 678, w: 100, h: 38 }, { p: 17, cx: 162, y: 268, w: 100, h: 38 },
             { p: 20, cx: 224, y: 731, w: 100, h: 38 }, { p: 25, cx: 162, y: 349, w: 100, h: 38 }],
      stamps: [{ p: 8, cx: 162, y: 404, w: 68 }, { p: 17, cx: 162, y: 422, w: 68 }, { p: 21, cx: 224, y: 165, w: 68 }, { p: 25, cx: 162, y: 503, w: 68 }],
    },
    // ---- 55: family-court filing set for a female client (property claim p0-7, affidavit p6, attestation p7; maintenance claim
    // p8-15, affidavit p14, attestation p15; form 4 p16-19, declaration + attestation p19). One signature in 3 places;
    // lawyer stamp + auto date on 3 attestations. Letter, 20 pages, enc:doc.
    55: {
      key: 'famSet2', file: 'enc:doc', encFile: true, title: 'תביעה רכושית, תביעת מזונות והרצאת פרטים (טופס 4)',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהירים וההצהרות נכון.',
      intro: 'אלה המסמכים שיוגשו לבית המשפט לענייני משפחה: התביעה הרכושית, תביעת המזונות והרצאת הפרטים (טופס 4). קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשני התצהירים ובטופס 4.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 7, x0: 258, x1: 312, y: 118, s: 10.5, f: 'r', white: [258, 107, 312, 122] },
        { k: 'l_date2', auto: 'date', signed: true, p: 15, x0: 258, x1: 312, y: 118, s: 10.5, f: 'r', white: [258, 107, 312, 122] },
        { k: 'l_date3', auto: 'date', signed: true, p: 19, x0: 223, x1: 273, y: 499.5, s: 10, f: 'r', white: [223, 489, 273, 503] },
      ],
      sigs: [{ p: 6, cx: 162, y: 588, w: 100, h: 38 }, { p: 14, cx: 162, y: 624, w: 100, h: 38 }, { p: 19, cx: 224, y: 445, w: 100, h: 38 }],
      stamps: [{ p: 7, cx: 123, y: 211, w: 68 }, { p: 15, cx: 123, y: 211, w: 68 }, { p: 19, cx: 128, y: 578, w: 68 }],
    },
    // ---- 56: response with a supporting affidavit of a male declarant (company signatory), Letter, 9 pages incl. one
    // landscape page, enc:doc. Signature on his line (page index 6); on the signed copy only, the attestation date
    // replaces the "ביום ____" blank and the lawyer stamp sits on his line.
    56: {
      key: 'respAffM', file: 'enc:doc', encFile: true, title: 'תגובה לבקשה להפקדת ערובה, כולל תצהיר',
      confirm: 'קראתי את התגובה ואת התצהיר במלואם, על כל עמודיהם, ואני מאשר שתוכן התצהיר נכון.',
      intro: 'זו התגובה שתוגש לבית המשפט, והתצהיר שלך בעמוד 7. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בתצהיר.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 6, x0: 174, x1: 226, y: 402.5, s: 10.5, f: 'r', white: [174, 391, 226, 406] },
      ],
      sigs: [{ p: 6, cx: 162, y: 326, w: 100, h: 38 }],
      stamps: [{ p: 6, cx: 154, y: 463, w: 66 }],
    },
    // ---- 57: client fee agreement of a male client (Eran's docx, Letter, 5 pages, enc:doc). The client's signature goes
    // on the "ראשי תיבות הלקוח" footer line of every page (index 0-4) and on his signature line on page index 4;
    // on the signed copy only, the signing date fills the "ביום ____" blank on page index 0.
    57: {
      key: 'feeM5', file: 'enc:doc', encFile: true, title: 'הסכם שכר טרחה',
      confirm: 'קראתי את כל ההסכם, על כל עמודיו, ואני מסכים לתנאיו.',
      intro: 'זה הסכם שכר הטרחה. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בתחתית כל עמוד ובסוף ההסכם, ותאריך החתימה ייכנס אוטומטית.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'date', auto: 'date', signed: true, x0: 192, x1: 256, y: 159.5, s: 11, f: 'r' },
      ],
      sigs: [{ p: 0, cx: 264, y: 756, w: 52, h: 22 }, { p: 1, cx: 264, y: 756, w: 52, h: 22 }, { p: 2, cx: 264, y: 756, w: 52, h: 22 },
             { p: 3, cx: 264, y: 756, w: 52, h: 22 }, { p: 4, cx: 264, y: 756, w: 52, h: 22 }, { p: 4, cx: 418, y: 547, w: 110, h: 40 }],
    },
    // ---- 58: family court 29.11.2026: custody affidavit (p0-3), support affidavit (p4-5), form 4 (p6-10), all Letter.
    58: {
      key: 'famTch', file: 'enc:doc', encFile: true, title: 'תצהירים והרצאת פרטים לבית המשפט לענייני משפחה',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהירים והרצאת הפרטים נכון.',
      intro: 'אלה שני התצהירים שלך (לתביעה בעניין הילדים ולתביעת המזונות) והרצאת הפרטים (טופס 4) לתביעת המזונות, לפי מה שענית היום. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשלושת המקומות הנדרשים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_date1', auto: 'date', signed: true, p: 3, x0: 443, x1: 503, y: 168.5, s: 10.5, f: 'r', white: [440, 156.5, 506, 172] },
        { k: 'l_date1', auto: 'date', signed: true, p: 3, x0: 189, x1: 249, y: 240.5, s: 10.5, f: 'r', white: [186, 228.5, 252, 244] },
        { k: 'c_date2', auto: 'date', signed: true, p: 5, x0: 443, x1: 503, y: 267.5, s: 10.5, f: 'r', white: [440, 255.5, 506, 271] },
        { k: 'l_date2', auto: 'date', signed: true, p: 5, x0: 189, x1: 249, y: 339.5, s: 10.5, f: 'r', white: [186, 327.5, 252, 343] },
        { k: 'l_date3', auto: 'date', signed: true, p: 10, x0: 212, x1: 268, y: 64, s: 10.5, f: 'r', white: [209, 53, 271, 67.5] },
      ],
      sigs: [{ p: 3, cx: 162, y: 128.5, w: 100, h: 38 }, { p: 5, cx: 162, y: 227.5, w: 100, h: 38 }, { p: 9, cx: 224, y: 667, w: 100, h: 36 }],
      stamps: [{ p: 3, cx: 258, y: 318, w: 62 }, { p: 5, cx: 258, y: 417, w: 62 }, { p: 10, cx: 130, y: 132, w: 58 }],
    },
    // ---- 59: family court 30.11.2026 re-sign after header tab fix: affidavits p0-3 / p4-5, form 4 p6-10 (attorney block moved to p10 top).
    59: {
      key: 'famTch2', file: 'enc:doc', encFile: true, title: 'תצהירים והרצאת פרטים לבית המשפט לענייני משפחה (גרסה מתוקנת)',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהירים והרצאת הפרטים נכון.',
      intro: 'אלה אותם שני תצהירים והרצאת הפרטים (טופס 4) שחתמת עליהם אתמול. התוכן לא השתנה; תיקנו רק את העיצוב של הכותרות. קראי את העמודים, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשלושת המקומות הנדרשים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_date1', auto: 'date', signed: true, p: 3, x0: 443, x1: 503, y: 168.5, s: 10.5, f: 'r', white: [440, 156.5, 506, 172] },
        { k: 'l_date1', auto: 'date', signed: true, p: 3, x0: 189, x1: 249, y: 240.5, s: 10.5, f: 'r', white: [186, 228.5, 252, 244] },
        { k: 'c_date2', auto: 'date', signed: true, p: 5, x0: 443, x1: 503, y: 267.5, s: 10.5, f: 'r', white: [440, 255.5, 506, 271] },
        { k: 'l_date2', auto: 'date', signed: true, p: 5, x0: 189, x1: 249, y: 339.5, s: 10.5, f: 'r', white: [186, 327.5, 252, 343] },
        { k: 'l_date3', auto: 'date', signed: true, p: 10, x0: 212, x1: 268, y: 86, s: 10.5, f: 'r', white: [209, 75, 271, 89.5] },
      ],
      sigs: [{ p: 3, cx: 162, y: 128.5, w: 100, h: 38 }, { p: 5, cx: 162, y: 227.5, w: 100, h: 38 }, { p: 9, cx: 224, y: 667, w: 100, h: 36 }],
      stamps: [{ p: 3, cx: 258, y: 318, w: 62 }, { p: 5, cx: 258, y: 417, w: 62 }, { p: 10, cx: 130, y: 154, w: 58 }],
    },
    // ---- 60: family court 30.11.2026 final re-sign: custody affidavit p0-3, support affidavit p4-5, form 4 p6-10, reg. 9 notice p11 (A4).
    60: {
      key: 'famTch3', file: 'enc:doc', encFile: true, title: 'תצהירים, הרצאת פרטים והודעה לבית המשפט לענייני משפחה (נוסח סופי)',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהירים, הרצאת הפרטים וההודעה נכון.',
      intro: 'זה הקובץ האחרון לחתימה לפני ההגשה. תוכן התצהירים והרצאת הפרטים לא השתנה: עדכנו רק את הכותרות לפי בית המשפט לענייני משפחה, תיקנו מילה אחת ("בית המשפט" במקום "בית הדין"), והוספנו בסוף טופס קצר שבית המשפט דורש, הודעה על כך שהיה הליך יישוב סכסוך. חתימה אחת שלך תיכנס בכל ארבעת המקומות. סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין".',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_date1', auto: 'date', signed: true, p: 3, x0: 443, x1: 503, y: 168.5, s: 10.5, f: 'r', white: [440, 156.5, 506, 172] },
        { k: 'l_date1', auto: 'date', signed: true, p: 3, x0: 189, x1: 249, y: 240.5, s: 10.5, f: 'r', white: [186, 228.5, 252, 244] },
        { k: 'c_date2', auto: 'date', signed: true, p: 5, x0: 443, x1: 503, y: 371, s: 10.5, f: 'r', white: [440, 359, 506, 374.5] },
        { k: 'l_date2', auto: 'date', signed: true, p: 5, x0: 189, x1: 249, y: 443, s: 10.5, f: 'r', white: [186, 431, 252, 446.5] },
        { k: 'l_date3', auto: 'date', signed: true, p: 10, x0: 212, x1: 268, y: 86, s: 10.5, f: 'r', white: [209, 75, 271, 89.5] },
        { k: 'c_date4', auto: 'date', signed: true, p: 11, x0: 380, x1: 486, y: 693, s: 10.5, f: 'r' }, // p11 is A4; sign-core uses page 0 height (792), so y = A4 y - 50
      ],
      sigs: [{ p: 3, cx: 162, y: 128.5, w: 100, h: 38 }, { p: 5, cx: 162, y: 331, w: 100, h: 38 }, { p: 9, cx: 224, y: 667, w: 100, h: 36 }, { p: 11, cx: 163, y: 694, w: 100, h: 34 }],
      stamps: [{ p: 3, cx: 258, y: 318, w: 62 }, { p: 5, cx: 258, y: 520.5, w: 62 }, { p: 10, cx: 130, y: 154, w: 58 }],
    },
    // ---- 61: corrected set of 55 (property claim, maintenance claim, form 4), A4, 20 pages, enc:doc. The property
    // affidavit moved whole to page index 7 (client line, attestation and stamp on the same page); the rest as in 55.
    61: {
      key: 'famSet3', file: 'enc:doc', encFile: true, title: 'תביעה רכושית, תביעת מזונות והרצאת פרטים (טופס 4), נוסח מתוקן',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהירים וההצהרות נכון.',
      intro: 'אלה המסמכים שיוגשו לבית המשפט לענייני משפחה, בנוסח מתוקן: התביעה הרכושית, תביעת המזונות והרצאת הפרטים (טופס 4). קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשני התצהירים ובטופס 4.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 7, x0: 258, x1: 312, y: 325, s: 10.5, f: 'r', white: [258, 314, 312, 329] },
        { k: 'l_date2', auto: 'date', signed: true, p: 15, x0: 258, x1: 312, y: 118, s: 10.5, f: 'r', white: [258, 107, 312, 122] },
        { k: 'l_date3', auto: 'date', signed: true, p: 19, x0: 223, x1: 273, y: 499.5, s: 10, f: 'r', white: [223, 489, 273, 503] },
      ],
      sigs: [{ p: 7, cx: 162, y: 250, w: 100, h: 38 }, { p: 14, cx: 162, y: 624, w: 100, h: 38 }, { p: 19, cx: 224, y: 445, w: 100, h: 38 }],
      stamps: [{ p: 7, cx: 123, y: 418, w: 68 }, { p: 15, cx: 123, y: 211, w: 68 }, { p: 19, cx: 128, y: 578, w: 68 }],
    },
    // ---- 62: response to a temporary-maintenance request with the respondent's affidavit (male), Letter, 20 pages
    // incl. annexes, enc:doc. Signature on his line (page index 6); on the signed copy only, the attestation date fills
    // the "ביום __________" blank and the lawyer stamp sits on the lawyer's line.
    62: {
      key: 'respMezM', file: 'enc:doc', encFile: true, title: 'תגובה לבקשה למזונות זמניים, תצהיר ונספחים',
      confirm: 'קראתי את התגובה, את התצהיר ואת הנספחים במלואם, על כל עמודיהם, ואני מאשר שתוכן התצהיר נכון. ידוע לי שאני חותם על תצהיר, ושאם לא אומר את האמת אהיה צפוי לעונשים הקבועים בחוק.',
      intro: 'זו התגובה שתוגש לבית המשפט, והתצהיר שלך בעמוד 7. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בתצהיר.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 6, x0: 188, x1: 238.5, y: 392.8, s: 11, f: 'r', white: [187, 382.8, 239, 397.8] },
      ],
      sigs: [{ p: 6, cx: 162, y: 320, w: 100, h: 38 }],
      stamps: [{ p: 6, cx: 162, y: 477, w: 68 }],
    },
    // ---- 63: urgent interim-maintenance request (6 pages, affidavit + attestation on page index 5) followed by the
    // claimant's form 4 (4 pages, affidavit + attestation on page index 9), female declarant, Letter, enc:doc.
    // The client fills the number of rooms (form 4, page index 7). On the signed copy only, the attestation dates
    // fill the "___.12.2026" blanks and the lawyer stamp sits on the lawyer's lines.
    63: {
      key: 'mezZmF4', file: 'enc:doc', encFile: true, title: 'בקשה דחופה למזונות זמניים והרצאת פרטים (טופס 4)',
      confirm: 'קראתי את הבקשה ואת הרצאת הפרטים במלואן, על כל עמודיהן, ואני מאשרת שתוכן התצהירים נכון. ידוע לי שאני חותמת על תצהיר, ושאם לא אומר את האמת אהיה צפויה לעונשים הקבועים בחוק.',
      intro: 'זו הבקשה למזונות שתוגש לבית המשפט, ואחריה הרצאת הפרטים. התצהירים שלך בעמוד 6 ובעמוד 10. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), מלאי את מספר החדרים בבית, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשני התצהירים.',
      askTitle: 'פרט אחד להשלמה',
      fields: [
        { k: 'name', hidden: true },
        { k: 'rooms', ask: 'כמה חדרים יש בבית של אמך בדימונה? (מספר)', req: true, p: 7, x0: 170, x1: 214, y: 717, s: 10.5, f: 'r', white: [184, 706, 201, 721] },
        { k: 'l_date1', auto: 'date', signed: true, p: 5, x0: 190, x1: 244, y: 352.3, s: 11, f: 'r', white: [190, 341, 244, 356] },
        { k: 'l_date2', auto: 'date', signed: true, p: 9, x0: 230, x1: 280, y: 210, s: 10.5, f: 'r', white: [230, 199.5, 280, 213.5] },
        { k: 'c_line1', fixed: 'המצהירה אישרה, לפני חתימתה, כי קראה את כל המסמך במלואו, על כל עמודיו, וכי תוכן תצהיריה נכון.', signed: true,
          p: 5, x1: 540, y: 495, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_label1', fixed: 'תאריך החתימה הדיגיטלית:', signed: true, p: 5, x1: 540, y: 511, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_date1', auto: 'date', signed: true, p: 5, x1: 413, y: 511, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_line2', fixed: 'המצהירה אישרה, לפני חתימתה, כי קראה את כל המסמך במלואו, על כל עמודיו, וכי תוכן תצהיריה נכון.', signed: true,
          p: 9, x1: 540, y: 425, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_label2', fixed: 'תאריך החתימה הדיגיטלית:', signed: true, p: 9, x1: 540, y: 441, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_date2', auto: 'date', signed: true, p: 9, x1: 413, y: 441, s: 10.5, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 5, cx: 202, y: 270, w: 100, h: 38 }, { p: 9, cx: 224, y: 154, w: 100, h: 38 }],
      stamps: [{ p: 5, cx: 162, y: 446, w: 68 }, { p: 9, cx: 224, y: 282, w: 68 }],
    },
    // ---- 64: as 61 plus the interim-maintenance motion appended (page index 20-23); its affidavit, attestation date
    // and stamp sit on page index 23, client line y 419, attestation lines y 495 and 590.
    64: {
      key: 'famSet4', file: 'enc:doc', encFile: true, title: 'תביעה רכושית, תביעת מזונות, הרצאת פרטים (טופס 4) ובקשה למזונות זמניים',
      confirm: 'קראתי את כל המסמכים במלואם, על כל עמודיהם, ואני מאשרת שתוכן התצהירים וההצהרות נכון.',
      intro: 'אלה המסמכים שיוגשו לבית המשפט לענייני משפחה, בנוסח מתוקן: התביעה הרכושית, תביעת המזונות, הרצאת הפרטים (טופס 4) ובקשה למזונות זמניים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשלושת התצהירים ובטופס 4.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 7, x0: 258, x1: 312, y: 325, s: 10.5, f: 'r', white: [258, 314, 312, 329] },
        { k: 'l_date2', auto: 'date', signed: true, p: 15, x0: 258, x1: 312, y: 118, s: 10.5, f: 'r', white: [258, 107, 312, 122] },
        { k: 'l_date3', auto: 'date', signed: true, p: 19, x0: 223, x1: 273, y: 499.5, s: 10, f: 'r', white: [223, 489, 273, 503] },
        { k: 'l_date4', auto: 'date', signed: true, p: 23, x0: 258, x1: 312, y: 491.5, s: 10.5, f: 'r', white: [258, 480.5, 312, 495.5] },
      ],
      sigs: [{ p: 7, cx: 162, y: 250, w: 100, h: 38 }, { p: 14, cx: 162, y: 624, w: 100, h: 38 }, { p: 19, cx: 224, y: 445, w: 100, h: 38 }, { p: 23, cx: 162, y: 417, w: 100, h: 38 }],
      stamps: [{ p: 7, cx: 123, y: 418, w: 68 }, { p: 15, cx: 123, y: 211, w: 68 }, { p: 19, cx: 128, y: 578, w: 68 }, { p: 23, cx: 123, y: 585, w: 68 }],
    },
    // ---- 65: single document of a family-court filing set (female client), enc:doc, Letter.
    65: {
      key: 'famClaim', file: 'enc:doc', encFile: true, title: 'כתב תביעה רכושית ותצהיר',
      confirm: 'קראתי את המסמך במלואו, על כל עמודיו, ואני מאשרת שכל העובדות שבו נכונות.',
      intro: 'זו התביעה הרכושית על הדירה, עם התצהיר שלך. קראי את כל העמודים עד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם כל העובדות נכונות, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 8, x0: 252, x1: 316, y: 325.5, s: 10.5, f: 'r', white: [247, 314, 321, 329] },
      ],
      sigs: [{ p: 8, cx: 162, y: 250, w: 100, h: 38 }],
      stamps: [{ p: 8, cx: 162, y: 404, w: 68 }],
    },
    // ---- 66: single document of a family-court filing set (female client), enc:doc, Letter.
    66: {
      key: 'famF3', file: 'enc:doc', encFile: true, title: 'הרצאת פרטים בתביעה רכושית (טופס 3)',
      confirm: 'קראתי את המסמך במלואו, על כל עמודיו, ואני מאשרת שכל העובדות שבו נכונות.',
      intro: 'זו הרצאת הפרטים לתביעה הרכושית (טופס 3). קראי את כל העמודים עד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם כל העובדות נכונות, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
      ],
      sigs: [{ p: 1, cx: 162, y: 678, w: 100, h: 38 }],
      stamps: [],
    },
    // ---- 67: single document of a family-court filing set (female client), enc:doc, Letter.
    67: {
      key: 'famMaint', file: 'enc:doc', encFile: true, title: 'כתב תביעה למזונות ותצהיר',
      confirm: 'קראתי את המסמך במלואו, על כל עמודיו, ואני מאשרת שכל העובדות שבו נכונות.',
      intro: 'זו תביעת המזונות, עם התצהיר שלך. קראי את כל העמודים עד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם כל העובדות נכונות, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 6, x0: 252, x1: 316, y: 343.5, s: 10.5, f: 'r', white: [247, 332, 321, 347] },
      ],
      sigs: [{ p: 6, cx: 162, y: 268, w: 100, h: 38 }],
      stamps: [{ p: 6, cx: 162, y: 422, w: 68 }],
    },
    // ---- 68: single document of a family-court filing set (female client), enc:doc, Letter.
    68: {
      key: 'famF4', file: 'enc:doc', encFile: true, title: 'הרצאת פרטים בתביעת מזונות (טופס 4)',
      confirm: 'קראתי את המסמך במלואו, על כל עמודיו, ואני מאשרת שכל העובדות שבו נכונות.',
      intro: 'זו הרצאת הפרטים לתביעת המזונות (טופס 4): ההכנסות, ההוצאות והרכוש. קראי את כל העמודים עד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם כל העובדות נכונות, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 3, x0: 223, x1: 281, y: 108.5, s: 10, f: 'r', white: [217, 97, 286, 112] },
      ],
      sigs: [{ p: 2, cx: 224, y: 731, w: 100, h: 38 }],
      stamps: [{ p: 3, cx: 224, y: 165, w: 68 }],
    },
    // ---- 69: single document of a family-court filing set (female client), enc:doc, Letter.
    69: {
      key: 'famMot', file: 'enc:doc', encFile: true, title: 'בקשה למזונות זמניים ותצהיר',
      confirm: 'קראתי את המסמך במלואו, על כל עמודיו, ואני מאשרת שכל העובדות שבו נכונות.',
      intro: 'זו הבקשה למזונות זמניים, עם התצהיר שלך. קראי את כל העמודים עד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם כל העובדות נכונות, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 3, x0: 252, x1: 316, y: 424.5, s: 10.5, f: 'r', white: [247, 413, 321, 428] },
      ],
      sigs: [{ p: 3, cx: 162, y: 349, w: 100, h: 38 }],
      stamps: [{ p: 3, cx: 162, y: 503, w: 68 }],
    },
    // ---- 70: complete filing signed by a male declarant (urgent enforcement request, 3.12.2026), enc:doc,
    // Letter, 12 pages; affidavit on page index 4, lawyer's confirmation on the same page. Coordinates from pdftotext -bbox.
    70: {
      key: 'fullM70', file: 'enc:doc', encFile: true, title: 'בקשה דחופה לאכיפת החלטה, כולל תצהיר ונספחים',
      confirm: 'קראתי את כל המסמך במלואו, על כל עמודיו, ואני מאשר שתוכן התצהיר נכון.',
      intro: 'זה המסמך המלא שיוגש לבית המשפט: הבקשה, התצהיר שלך והנספחים. קרא את כל העמודים עד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם כל העובדות נכונות, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בתצהיר. אם משהו לא נכון, אל תחתום ותכתוב לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 4, x0: 184, x1: 244, y: 469.5, s: 10.5, f: 'r', white: [182, 458, 246, 473] },
        { k: 'c_line', fixed: 'המצהיר אישר, לפני חתימתו, כי קרא את כל המסמך במלואו, על כל עמודיו, וכי תוכן תצהירו נכון.', signed: true,
          p: 4, x1: 540, y: 690, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_label', fixed: 'תאריך החתימה הדיגיטלית:', signed: true, p: 4, x1: 540, y: 706, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_date', auto: 'date', signed: true, p: 4, x1: 413, y: 706, s: 10.5, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 4, cx: 162, y: 395, w: 95, h: 38 }],
      stamps: [{ p: 4, cx: 162, y: 534, w: 68 }],
    },
    // ---- 71: joint power of attorney of two clients (grandparents' contact claim), A4, 1 page, enc:doc, two-step:
    // the wife signs first and forwards a link to her husband; on the completed copy: date on the "ולראיה" line and lawyer stamp.
    71: {
      key: 'poaJoint', file: 'enc:doc', encFile: true, title: 'ייפוי כוח', twoStep: true,
      noun: 'ייפוי הכוח', nounTo: 'לייפוי הכוח',
      hint2: 'קרא את ייפוי הכוח, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      parties: [
        { k: 'name', g: 'f',
          intro: 'זה ייפוי הכוח המשותף לך ול{other}. קראי אותו עד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור ולחצי "חתימה". אחר כך לחצי "שלח ל{other} לחתימה" ובחרי את {other} בוואטסאפ. אחרי שגם הוא יחתום, ייפוי הכוח החתום יישלח לעורך הדין.',
          confirm: 'קראתי את ייפוי הכוח במלואו, ואני מאשרת את תוכנו.',
          sigs: [{ cx: 297.5, y: 677, w: 120, h: 45 }], dateLine: { cx: 297.5, y: 708 } },
        { k: 'name2', g: 'm',
          intro: '{other} כבר חתמה על ייפוי הכוח. קרא אותו עד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
          confirm: 'קראתי את ייפוי הכוח במלואו, ואני מאשר את תוכנו.',
          sigs: [{ cx: 470, y: 677, w: 120, h: 45 }], dateLine: { cx: 470, y: 708 } },
      ],
      fields: [
        { k: 'name', hidden: true }, { k: 'name2', hidden: true },
        { k: 'date', auto: 'date', final: true, x0: 343, x1: 395, y: 617, s: 11 },
      ],
      sigs: [],
      stamps: [{ cx: 125, y: 677, w: 85 }],
    },
    // ---- 72: תביעה רכושית, בנוסח המתוקן, ובסופו דף אישור קריאה והבנה בעברית וברומנית (enc:doc).
    72: {
      key: 'vpRech', file: 'enc:doc', encFile: true, title: 'תביעה רכושית',
      confirm: "קראתי את המסמך כולו, על כל עמודיו, והבנתי את תוכנו, אף שהוא כתוב בעברית. אני מאשרת שתוכן ההצהרות בו נכון. / Am citit integral documentul, la toate paginile, și am înțeles conținutul lui, deși este redactat în limba ebraică. Confirm că declarațiile din el sunt adevărate.",
      intro: "זה כתב התביעה הרכושית (איזון משאבים, פירוק שיתוף בדירה ודמי שימוש), שיוגש לבית המשפט לענייני משפחה. קראי את כל העמודים במלואם (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי \"חתימה\" ואז \"שלח לעורך הדין\". / Acesta este cererea privind bunurile (echilibrarea bunurilor, partajul apartamentului și plata pentru folosință), care va fi depus la instanța pentru familie. Citiți integral toate paginile (puteți deschide pe tot ecranul cu butonul de sub document), bifați căsuța de confirmare, apăsați \"חתימה\" și apoi \"שלח לעורך הדין\".",
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 7, x0: 258, x1: 312, y: 325, s: 10.5, f: 'r', white: [258, 314, 312, 329] },
        { k: 'l_dconf', auto: 'date', signed: true, p: 8, x0: 117, x1: 171, y: 444.5, s: 10.5, f: 'r', white: [117, 433.5, 171, 448.5] },
      ],
      sigs: [{ p: 7, cx: 162, y: 250, w: 100, h: 38 }, { p: 8, cx: 162, y: 377.5, w: 100, h: 38 }],
      stamps: [{ p: 7, cx: 123, y: 418, w: 68 }],
    },
    // ---- 73: תביעת מזונות לקטין, בנוסח המתוקן, ובסופו דף אישור קריאה והבנה בעברית וברומנית (enc:doc).
    73: {
      key: 'vpMezo', file: 'enc:doc', encFile: true, title: 'תביעת מזונות לקטין',
      confirm: "קראתי את המסמך כולו, על כל עמודיו, והבנתי את תוכנו, אף שהוא כתוב בעברית. אני מאשרת שתוכן ההצהרות בו נכון. / Am citit integral documentul, la toate paginile, și am înțeles conținutul lui, deși este redactat în limba ebraică. Confirm că declarațiile din el sunt adevărate.",
      intro: "זה כתב התביעה למזונות הקטין, שיוגש לבית המשפט לענייני משפחה. קראי את כל העמודים במלואם (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי \"חתימה\" ואז \"שלח לעורך הדין\". / Acesta este cererea de pensie de întreținere pentru copil, care va fi depus la instanța pentru familie. Citiți integral toate paginile (puteți deschide pe tot ecranul cu butonul de sub document), bifați căsuța de confirmare, apăsați \"חתימה\" și apoi \"שלח לעורך הדין\".",
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 7, x0: 258, x1: 312, y: 406.3, s: 10.5, f: 'r', white: [258, 395.3, 312, 410.3] },
        { k: 'l_dconf', auto: 'date', signed: true, p: 8, x0: 117, x1: 171, y: 408.5, s: 10.5, f: 'r', white: [117, 397.5, 171, 412.5] },
      ],
      sigs: [{ p: 7, cx: 162, y: 331.5, w: 100, h: 38 }, { p: 8, cx: 162, y: 341.5, w: 100, h: 38 }],
      stamps: [{ p: 7, cx: 123, y: 499.5, w: 68 }],
    },
    // ---- 74: הרצאת פרטים (טופס 4), בנוסח המתוקן, ובסופו דף אישור קריאה והבנה בעברית וברומנית (enc:doc).
    74: {
      key: 'vpTofes4', file: 'enc:doc', encFile: true, title: 'הרצאת פרטים (טופס 4)',
      confirm: "קראתי את המסמך כולו, על כל עמודיו, והבנתי את תוכנו, אף שהוא כתוב בעברית. אני מאשרת שתוכן ההצהרות בו נכון. / Am citit integral documentul, la toate paginile, și am înțeles conținutul lui, deși este redactat în limba ebraică. Confirm că declarațiile din el sunt adevărate.",
      intro: "זה טופס 4, הרצאת הפרטים בתביעת המזונות, שיוגש לבית המשפט לענייני משפחה. קראי את כל העמודים במלואם (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי \"חתימה\" ואז \"שלח לעורך הדין\". / Acesta este formularul 4, declarația de detalii din cererea de pensie de întreținere, care va fi depus la instanța pentru familie. Citiți integral toate paginile (puteți deschide pe tot ecranul cu butonul de sub document), bifați căsuța de confirmare, apăsați \"חתימה\" și apoi \"שלח לעורך הדין\".",
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 3, x0: 223, x1: 273, y: 499.5, s: 10, f: 'r', white: [223, 489, 273, 503] },
        { k: 'l_dconf', auto: 'date', signed: true, p: 4, x0: 117, x1: 171, y: 408.5, s: 10.5, f: 'r', white: [117, 397.5, 171, 412.5] },
      ],
      sigs: [{ p: 3, cx: 224, y: 445, w: 100, h: 38 }, { p: 4, cx: 162, y: 341.5, w: 100, h: 38 }],
      stamps: [{ p: 3, cx: 128, y: 578, w: 68 }],
    },
    // ---- 75: בקשה למזונות זמניים, בנוסח המתוקן, ובסופו דף אישור קריאה והבנה בעברית וברומנית (enc:doc).
    75: {
      key: 'vpZmani', file: 'enc:doc', encFile: true, title: 'בקשה למזונות זמניים',
      confirm: "קראתי את המסמך כולו, על כל עמודיו, והבנתי את תוכנו, אף שהוא כתוב בעברית. אני מאשרת שתוכן ההצהרות בו נכון. / Am citit integral documentul, la toate paginile, și am înțeles conținutul lui, deși este redactat în limba ebraică. Confirm că declarațiile din el sunt adevărate.",
      intro: "זה הבקשה למזונות זמניים לקטין, שיוגש לבית המשפט לענייני משפחה. קראי את כל העמודים במלואם (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי \"חתימה\" ואז \"שלח לעורך הדין\". / Acesta este cererea de pensie de întreținere provizorie pentru copil, care va fi depus la instanța pentru familie. Citiți integral toate paginile (puteți deschide pe tot ecranul cu butonul de sub document), bifați căsuța de confirmare, apăsați \"חתימה\" și apoi \"שלח לעורך הדין\".",
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 4, x0: 258, x1: 312, y: 491.5, s: 10.5, f: 'r', white: [258, 480.5, 312, 495.5] },
        { k: 'l_dconf', auto: 'date', signed: true, p: 5, x0: 117, x1: 171, y: 408.5, s: 10.5, f: 'r', white: [117, 397.5, 171, 412.5] },
      ],
      sigs: [{ p: 4, cx: 162, y: 417, w: 100, h: 38 }, { p: 5, cx: 162, y: 341.5, w: 100, h: 38 }],
      stamps: [{ p: 4, cx: 123, y: 585, w: 68 }],
    },
    // A4. נוסח 4.12.2026 עם טבלאות צרכים, בלי דף אישור קריאה (שנחתם בנפרד כמסמך פנימי).
    76: {
      key: 'vaRech', file: 'enc:doc', encFile: true, title: 'תביעה רכושית',
      confirm: "קראתי את המסמך כולו, על כל עמודיו, והבנתי את תוכנו, אף שהוא כתוב בעברית. אני מאשרת שתוכן ההצהרות בו נכון. / Am citit integral documentul, la toate paginile, și am înțeles conținutul lui, deși este redactat în limba ebraică. Confirm că declarațiile din el sunt adevărate.",
      intro: "זהו כתב התביעה הרכושית (איזון משאבים, פירוק שיתוף בדירה ודמי שימוש), שיוגש לבית המשפט לענייני משפחה. קראי את כל העמודים במלואם (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי \"חתימה\" ואז \"שלח לעורך הדין\". / Acesta este cererea privind bunurile (echilibrarea bunurilor, partajul apartamentului și plata pentru folosință), care va fi depus la instanța pentru familie. Citiți integral toate paginile (puteți deschide pe tot ecranul cu butonul de sub document), bifați căsuța de confirmare, apăsați \"חתימה\" și apoi \"שלח לעורך הדין\".",
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 7, x0: 236, x1: 290, y: 325.3, s: 10.5, f: 'r', white: [236, 314, 290, 329.5] },
      ],
      sigs: [{ p: 7, cx: 153.6, y: 250.4, w: 100, h: 38 }],
      stamps: [{ p: 7, cx: 115, y: 418, w: 68 }],
    },
    // A4. נוסח 4.12.2026 עם טבלאות צרכים, בלי דף אישור קריאה (שנחתם בנפרד כמסמך פנימי).
    77: {
      key: 'vaMezo', file: 'enc:doc', encFile: true, title: 'תביעת מזונות לקטין',
      confirm: "קראתי את המסמך כולו, על כל עמודיו, והבנתי את תוכנו, אף שהוא כתוב בעברית. אני מאשרת שתוכן ההצהרות בו נכון. / Am citit integral documentul, la toate paginile, și am înțeles conținutul lui, deși este redactat în limba ebraică. Confirm că declarațiile din el sunt adevărate.",
      intro: "זהו כתב התביעה למזונות הקטין, שיוגש לבית המשפט לענייני משפחה. קראי את כל העמודים במלואם (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי \"חתימה\" ואז \"שלח לעורך הדין\". / Acesta este cererea de pensie de întreținere pentru copil, care va fi depus la instanța pentru familie. Citiți integral toate paginile (puteți deschide pe tot ecranul cu butonul de sub document), bifați căsuța de confirmare, apăsați \"חתימה\" și apoi \"שלח לעורך הדין\".",
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 7, x0: 236, x1: 290, y: 325.3, s: 10.5, f: 'r', white: [236, 314, 290, 329.5] },
      ],
      sigs: [{ p: 7, cx: 153.6, y: 250.4, w: 100, h: 38 }],
      stamps: [{ p: 7, cx: 115, y: 418, w: 68 }],
    },
    // A4. נוסח 4.12.2026 עם טבלאות צרכים, בלי דף אישור קריאה (שנחתם בנפרד כמסמך פנימי).
    78: {
      key: 'vaTofes4', file: 'enc:doc', encFile: true, title: 'הרצאת פרטים (טופס 4)',
      confirm: "קראתי את המסמך כולו, על כל עמודיו, והבנתי את תוכנו, אף שהוא כתוב בעברית. אני מאשרת שתוכן ההצהרות בו נכון. / Am citit integral documentul, la toate paginile, și am înțeles conținutul lui, deși este redactat în limba ebraică. Confirm că declarațiile din el sunt adevărate.",
      intro: "זהו טופס 4, הרצאת הפרטים בתביעת המזונות, שיוגש לבית המשפט לענייני משפחה. קראי את כל העמודים במלואם (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי \"חתימה\" ואז \"שלח לעורך הדין\". / Acesta este formularul 4, declarația de detalii din cererea de pensie de întreținere, care va fi depus la instanța pentru familie. Citiți integral toate paginile (puteți deschide pe tot ecranul cu butonul de sub document), bifați căsuța de confirmare, apăsați \"חתימה\" și apoi \"שלח לעורך הדין\".",
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 3, x0: 214.7, x1: 264.7, y: 338.1, s: 10, f: 'r', white: [214.7, 327.6, 264.7, 341.6] },
      ],
      sigs: [{ p: 3, cx: 215.7, y: 283.6, w: 100, h: 38 }],
      stamps: [{ p: 3, cx: 119.7, y: 416.6, w: 68 }],
    },
    // A4. נוסח 4.12.2026 עם טבלאות צרכים, בלי דף אישור קריאה (שנחתם בנפרד כמסמך פנימי).
    79: {
      key: 'vaZmani', file: 'enc:doc', encFile: true, title: 'בקשה למזונות זמניים',
      confirm: "קראתי את המסמך כולו, על כל עמודיו, והבנתי את תוכנו, אף שהוא כתוב בעברית. אני מאשרת שתוכן ההצהרות בו נכון. / Am citit integral documentul, la toate paginile, și am înțeles conținutul lui, deși este redactat în limba ebraică. Confirm că declarațiile din el sunt adevărate.",
      intro: "זהו הבקשה למזונות זמניים לקטין, שיוגש לבית המשפט לענייני משפחה. קראי את כל העמודים במלואם (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי \"חתימה\" ואז \"שלח לעורך הדין\". / Acesta este cererea de pensie de întreținere provizorie pentru copil, care va fi depus la instanța pentru familie. Citiți integral toate paginile (puteți deschide pe tot ecranul cu butonul de sub document), bifați căsuța de confirmare, apăsați \"חתימה\" și apoi \"שלח לעורך הדין\".",
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 4, x0: 236, x1: 290, y: 325.3, s: 10.5, f: 'r', white: [236, 314, 290, 329.5] },
      ],
      sigs: [{ p: 4, cx: 153.6, y: 250.4, w: 100, h: 38 }],
      stamps: [{ p: 4, cx: 115, y: 418, w: 68 }],
    },
    // אישור קריאה והבנה פנימי לארבעת המסמכים, בעברית וברומנית. לא מוגש לבית המשפט.
    80: {
      key: 'vaConf', file: 'enc:doc', encFile: true, title: 'אישור קריאה והבנה (מסמך פנימי)',
      confirm: "קראתי במלואם את ארבעת המסמכים והבנתי את תוכנם, אף שהם כתובים בעברית. / Am citit integral cele patru documente și am înțeles conținutul lor, deși sunt redactate în limba ebraică.",
      intro: "זהו אישור פנימי בין המשרד לבינך, והוא לא מוגש לבית המשפט: את מאשרת שקראת את ארבעת המסמכים והבנת אותם. / Aceasta este o confirmare internă între birou și dumneavoastră, care nu se depune la instanță: confirmați că ați citit și ați înțeles cele patru documente.",
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 0, x0: 109, x1: 162, y: 431, s: 10.5, f: 'r', white: [109, 419.8, 162, 434.8] },
      ],
      sigs: [{ p: 0, cx: 153.6, y: 364, w: 100, h: 38 }],
      stamps: [],
    },
    // ---- 81: maintenance claim of a female client (family court, Letter, 8 pages, enc:doc). Affidavit on page index 7:
    // her signature above her line, auto date in the attestation, lawyer stamp on his line.
    81: {
      key: 'mezClaimF8', file: 'enc:doc', encFile: true, title: 'כתב תביעה למזונות ותצהיר',
      confirm: 'קראתי את המסמך במלואו, על כל עמודיו, ואני מאשרת שכל העובדות שבו נכונות.',
      intro: 'זו תביעת המזונות שלך, עם התצהיר. קראי את כל העמודים עד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם כל העובדות נכונות, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 7, x0: 256, x1: 306, y: 312, s: 10.5, f: 'r', white: [255, 300.5, 307.5, 315.5] },
      ],
      sigs: [{ p: 7, cx: 162, y: 236.5, w: 100, h: 38 }],
      stamps: [{ p: 7, cx: 162, y: 378, w: 68 }],
    },
    // ---- 82: טופס 3 (הרצאת פרטים בתיק עיקרי), A4, 3 עמודים. חתימת הלקוחה בלבד, מעל הקו בעמוד 3.
    82: {
      key: 'vaForm3', file: 'enc:doc', encFile: true, title: 'הרצאת פרטים בתיק עיקרי (טופס 3)',
      confirm: "קראתי את הטופס כולו, על כל עמודיו, והבנתי את תוכנו, אף שהוא כתוב בעברית. אני מאשרת שהפרטים בו נכונים. / Am citit integral formularul, la toate paginile, și am înțeles conținutul lui, deși este redactat în limba ebraică. Confirm că datele din el sunt corecte.",
      intro: "זהו טופס 3, הרצאת הפרטים שמצורפת לתביעה הרכושית, לפי התשובות ששלחת. קראי את כל העמודים, סמני את תיבת האישור, לחצי \"חתימה\" ואז \"שלח לעורך הדין\". / Acesta este formularul 3, declarația de detalii care se atașează la cererea privind bunurile, completat conform răspunsurilor trimise de dumneavoastră. Citiți toate paginile, bifați căsuța de confirmare, apăsați \"חתימה\" și apoi \"שלח לעורך הדין\".",
      fields: [
        { k: 'name', hidden: true },
      ],
      sigs: [{ p: 2, cx: 488, y: 121.6, w: 100, h: 38 }],
      stamps: [],
    },
    // ---- 83: אישור קריאה והבנה פנימי לחמשת המסמכים (נוסח 4.12.2026), A4, עמוד אחד.
    83: {
      key: 'vaConf5', file: 'enc:doc', encFile: true, title: 'אישור קריאה והבנה (מסמך פנימי)',
      confirm: "קראתי במלואם את חמשת המסמכים והבנתי את תוכנם, אף שהם כתובים בעברית. / Am citit integral cele cinci documente și am înțeles conținutul lor, deși sunt redactate în limba ebraică.",
      intro: "זהו אישור פנימי בין המשרד לבינך, והוא לא מוגש לבית המשפט: את מאשרת שקראת את חמשת המסמכים והבנת אותם. / Aceasta este o confirmare internă între birou și dumneavoastră, care nu se depune la instanță: confirmați că ați citit și ați înțeles cele cinci documente.",
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 0, x0: 109, x1: 162, y: 597.5, s: 10.5, f: 'r', white: [109, 586.3, 162, 601.3] },
      ],
      sigs: [{ p: 0, cx: 153.6, y: 530.5, w: 100, h: 38 }],
      stamps: [],
    },
    // ---- 84: family court 05.12.2026 re-sign after full disclosure of support: support affidavit p0-2 (client sig p1, attorney date and stamp p2), form 4 p3-8 (declaration p7, attorney p8). Letter.
    84: {
      key: 'famTch4', file: 'enc:doc', encFile: true, title: 'תצהיר למזונות והרצאת פרטים (טופס 4), נוסח מעודכן',
      confirm: 'קראתי את התצהיר ואת הרצאת הפרטים במלואם, על כל עמודיהם, ואני מאשרת שתוכנם נכון.',
      intro: 'אלה התצהיר שלך לתביעת המזונות והרצאת הפרטים (טופס 4), אחרי שהוספנו את כל התמיכות וההכנסות שפירטת לי, ואת החובות. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשני המקומות הנדרשים.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_date2', auto: 'date', signed: true, p: 1, x0: 443, x1: 503, y: 659, s: 10.5, f: 'r', white: [440, 646.9, 506, 662.5] },
        { k: 'l_date2', auto: 'date', signed: true, p: 2, x0: 189, x1: 249, y: 114.5, s: 10.5, f: 'r', white: [186, 102.4, 252, 118] },
        { k: 'l_date3', auto: 'date', signed: true, p: 8, x0: 212, x1: 268, y: 86, s: 10.5, f: 'r', white: [209, 75, 271, 89.5] },
      ],
      sigs: [{ p: 1, cx: 162, y: 619, w: 100, h: 38 }, { p: 7, cx: 224, y: 335.3, w: 100, h: 36 }],
      stamps: [{ p: 2, cx: 258, y: 192, w: 62 }, { p: 8, cx: 130, y: 154, w: 58 }],
    },
    // ---- 85: joint POA (71) second signature only: the PDF already signed by the wife (enc:doc); the husband signs
    // under his name, with the digital-signing date under the line, the date on the "ולראיה" line and the lawyer stamp.
    85: {
      key: 'poaJoint2', file: 'enc:doc', encFile: true, title: 'ייפוי כוח',
      confirm: 'קראתי את ייפוי הכוח במלואו, ואני מאשר את תוכנו. / Я прочитал доверенность полностью и подтверждаю её содержание.',
      intro: 'השותפה לייפוי הכוח כבר חתמה עליו. קרא אותו, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". / Доверенность уже подписана второй стороной. Прочитайте её, отметьте галочку подтверждения, нажмите «חתימה» (подпись), а затем «שלח לעורך הדין» (отправить адвокату).',
      fields: [
        { k: 'name', hidden: true },
        { k: 'date', auto: 'date', signed: true, x0: 343, x1: 395, y: 617, s: 11 },
        { k: 'd_lbl', fixed: 'נחתם דיגיטלית ביום', signed: true, x1: 531.5, y: 708, s: 9, al: 'r', f: 'r' },
        { k: 'd_date', auto: 'date', signed: true, x0: 408.5, y: 708, s: 9, al: 'l', f: 'r' },
      ],
      sigs: [{ cx: 470, y: 677, w: 120, h: 45 }],
      stamps: [{ cx: 125, y: 677, w: 85 }],
    },
    // ---- 86: flight-compensation affidavit (A4 layout), A4, single declarant (female) on p2 (index 1):
    // signature over the line at y 591, auto date on her "תאריך" line, lawyer stamp + auto date in the attestation box.
    86: {
      key: 'flAffR', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה',
      confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
      intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה והתאריך ייכנסו במקום של המצהירה.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'd_date', auto: 'date', signed: true, p: 1, x0: 436, x1: 516, y: 577.5, s: 11, f: 'r', white: [435, 567, 517, 581] },
        { k: 'l_date1', auto: 'date', signed: true, p: 1, x0: 119.5, x1: 199.5, y: 664.5, s: 11, f: 'r', white: [118.5, 654, 200.5, 668] },
        { k: 'l_date2', auto: 'date', signed: true, p: 1, x0: 421, x1: 501, y: 768, s: 11, f: 'r', white: [420, 757.5, 502, 771.5] },
      ],
      sigs: [{ p: 1, cx: 125.8, y: 589, w: 100, h: 30 }],
      stamps: [{ p: 1, cx: 140.8, y: 771, w: 62 }],
    },
    // ---- 87: grandparents' dispute-resolution request (Form 8, Letter p0) + annex (cover p1, joint POA p2), two-step:
    // the grandmother signs on the upper line and forwards to the grandfather (lower line); date on the completed copy.
    87: {
      key: 'f8Sabim', file: 'enc:doc', encFile: true, title: 'בקשה ליישוב סכסוך', twoStep: true,
      noun: 'הבקשה', nounTo: 'לבקשה',
      hint2: 'קרא את הבקשה, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". / Прочитайте заявление, отметьте галочку, нажмите «חתימה» (подпись), затем «שלח לעורך הדין» (отправить адвокату).',
      parties: [
        { k: 'name', g: 'f',
          intro: 'זו הבקשה ליישוב סכסוך שתוגש לבית המשפט לענייני משפחה בבאר שבע, כדי לקבוע את הקשר שלכם עם הנכדים. קראי אותה, סמני את תיבת האישור ולחצי "חתימה". אחר כך לחצי "שלח ל{other} לחתימה" ובחרי את {other} בוואטסאפ. / Это заявление об урегулировании спора в суд по делам семьи в Беэр-Шеве об общении с внуками. Прочитайте, отметьте галочку и нажмите «חתימה» (подпись). Затем нажмите «שלח ל{other} לחתימה» и отправьте второй стороне в WhatsApp.',
          confirm: 'קראתי את הבקשה ואני מאשרת את תוכנה. / Я прочитала заявление и подтверждаю его содержание.',
          sigs: [{ cx: 162, y: 600, w: 90, h: 32 }] },
        { k: 'name2', g: 'm',
          intro: '{other} כבר חתמה על הבקשה ליישוב סכסוך. קרא אותה, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". / Заявление уже подписано второй стороной. Прочитайте его, отметьте галочку, нажмите «חתימה» (подпись), затем «שלח לעורך הדין» (отправить адвокату).',
          confirm: 'קראתי את הבקשה ואני מאשר את תוכנה. / Я прочитал заявление и подтверждаю его содержание.',
          sigs: [{ cx: 162, y: 647, w: 90, h: 32 }] },
      ],
      fields: [
        { k: 'name', hidden: true }, { k: 'name2', hidden: true },
        { k: 'date', auto: 'date', final: true, x0: 436, x1: 518, y: 683, s: 12, f: 'r', white: [434, 673, 520, 687] },
      ],
      sigs: [],
      stamps: [],
    },
    // ---- 88/89: grandparents' Form 8 package (same enc:doc as 87), signed separately: 88 = grandmother (upper line),
    // 89 = grandfather (lower line). Each sends to the lawyer; the two signatures and the date are merged in the office.
    88: {
      key: 'f8SabimA', file: 'enc:doc', encFile: true, title: 'בקשה ליישוב סכסוך',
      confirm: 'קראתי את הבקשה ואני מאשרת את תוכנה. / Я прочитала заявление и подтверждаю его содержание.',
      intro: 'זו הבקשה ליישוב סכסוך שתוגש לבית המשפט לענייני משפחה בבאר שבע, כדי לקבוע את הקשר שלכם עם הנכדים. קראי אותה, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". / Это заявление в суд по делам семьи в Беэр-Шеве об общении с внуками. Прочитайте его, отметьте галочку, нажмите «חתימה» (подпись), затем «שלח לעורך הדין» (отправить адвокату).',
      fields: [{ k: 'name', hidden: true }],
      sigs: [{ cx: 162, y: 600, w: 90, h: 32 }],
      stamps: [],
    },
    89: {
      key: 'f8SabimB', file: 'enc:doc', encFile: true, title: 'בקשה ליישוב סכסוך',
      confirm: 'קראתי את הבקשה ואני מאשר את תוכנה. / Я прочитал заявление и подтверждаю его содержание.',
      intro: 'זו הבקשה ליישוב סכסוך שתוגש לבית המשפט לענייני משפחה בבאר שבע, כדי לקבוע את הקשר שלכם עם הנכדים. קרא אותה, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". / Это заявление в суд по делам семьи в Беэр-Шеве об общении с внуками. Прочитайте его, отметьте галочку, нажмите «חתימה» (подпись), затем «שלח לעורך הדין» (отправить адвокату).',
      fields: [{ k: 'name', hidden: true }],
      sigs: [{ cx: 162, y: 647, w: 90, h: 32 }],
      stamps: [],
    },
    // ---- 90: private-client fee agreement (A4, 4 pages, Eran's docx via LibreOffice, 05.12.2026). Signing date replaces the
    // underscores on the "נערך ונחתם ביום" line (p0); full signature on the client's line (right column, p3); initials in every footer.
    90: {
      key: 'feeA4', file: 'enc:doc', encFile: true, title: 'הסכם שכר טרחה',
      confirm: 'קראתי את כל ההסכם, על כל עמודיו, ואני מסכימה לתנאיו.',
      intro: 'זה הסכם שכר הטרחה. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בסוף ההסכם ובתחתית כל עמוד, ותאריך החתימה ייכנס אוטומטית.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'date', auto: 'date', signed: true, x0: 197, x1: 314, y: 140.5, s: 12, f: 'r', white: [195, 130, 316, 144] },
      ],
      sigs: [{ p: 3, cx: 410.4, y: 321, w: 110, h: 32 },
        { p: 0, cx: 265.5, y: 813, w: 60, h: 18 }, { p: 1, cx: 265.5, y: 813, w: 60, h: 18 },
        { p: 2, cx: 265.5, y: 813, w: 60, h: 18 }, { p: 3, cx: 265.5, y: 813, w: 60, h: 18 }],
    },
    // ---- 91: annex A to the fee agreement, AI-tools informed consent (A4, 1 page, 05.12.2026). The client must pick one of
    // three options (choices): a tick is drawn in the chosen box. Date on the "תאריך" line, signature on the client's line.
    91: {
      key: 'aiAnnexA4', file: 'enc:doc', encFile: true, title: "נספח א' להסכם שכר הטרחה - הסכמה לשימוש בכלי בינה מלאכותית",
      confirm: 'קראתי את הנספח במלואו, קיבלתי הסבר עליו, ואני חותמת מרצוני החופשי.',
      intro: 'זה נספח א\' להסכם שכר הטרחה: ההסכמה שלך לשימוש בכלי בינה מלאכותית. קראי אותו, בחרי למטה אפשרות אחת (ההחלטה שלך, והיא לא משפיעה על הייצוג או על שכר הטרחה), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין".',
      choices: { label: 'בחרי אפשרות אחת:', opts: [
        { text: 'מסכימה, לרבות הזנת מסמכים ומידע מזהה שלי ושל ילדיי', x: 514, y: 443.5 },
        { text: 'מסכימה חלקית, רק לאחר הסרת שמות, מספרי זהות, כתובות ופרטים מזהים אחרים', x: 514, y: 463.6 },
        { text: 'אינני מסכימה להזנת מידע מזהה או חסוי שלי או של ילדיי', x: 514, y: 483.8 },
      ] },
      fields: [
        { k: 'name', hidden: true },
        { k: 'date', auto: 'date', signed: true, x0: 245, x1: 314, y: 580.5, s: 12, f: 'r', white: [243, 570, 316, 584] },
      ],
      sigs: [{ cx: 410.4, y: 613, w: 110, h: 34 }, { cx: 265.5, y: 813, w: 60, h: 18 }],
    },
    // ---- 92: family-court request + supporting affidavit (Letter, 5 pages, docx via LibreOffice, 06.12.2026). Client (male)
    // signs on his affidavit line (p4); signing date on the attestation line (p4); lawyer stamp on the request (p3) and attestation (p4).
    92: {
      key: 'reqAffM5', file: 'enc:doc', encFile: true, title: 'בקשה לבית המשפט ותצהיר',
      confirm: 'קראתי את הבקשה ואת התצהיר במלואם, על כל עמודיהם, ואני מאשר שתוכנם נכון.',
      intro: 'זו הבקשה לבית המשפט בעניין הקשר עם בתך, והתצהיר שלך שתומך בה. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס במקום של המצהיר בתצהיר.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date', auto: 'date', signed: true, p: 4, x0: 364, x1: 449, y: 446.5, s: 12, f: 'r', white: [362, 435, 451, 449.5] },
      ],
      sigs: [{ p: 4, cx: 162, y: 374, w: 100, h: 36 }],
      stamps: [{ p: 3, cx: 162, y: 195, w: 62 }, { p: 4, cx: 162, y: 518, w: 62 }],
    },
    // ---- 93: Short affidavits (custody + support), one page each, enc:doc A4.
    93: {
      key: 'famTchShort', file: 'enc:doc', encFile: true, title: 'תצהירים מקוצרים לבית המשפט',
      confirm: 'קראתי את שני התצהירים במלואם, ואני מאשרת שתוכנם נכון.',
      intro: 'אלה שני התצהירים המקוצרים, עמוד אחד כל אחד: תצהיר לתביעת האפוטרופסות והקשר, ותצהיר לתביעת המזונות. הם מחליפים את התצהירים הארוכים. קראי את שני העמודים, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין".',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_date1', auto: 'date', signed: true, p: 0, x0: 437, x1: 493, y: 625, s: 10.5, f: 'r', white: [433, 613, 497, 628.5] },
        { k: 'l_date1', auto: 'date', signed: true, p: 0, x0: 183, x1: 239, y: 652, s: 10.5, f: 'r', white: [179, 640, 243, 655.5] },
        { k: 'c_date2', auto: 'date', signed: true, p: 1, x0: 437, x1: 493, y: 544, s: 10.5, f: 'r', white: [433, 532, 497, 547.5] },
        { k: 'l_date2', auto: 'date', signed: true, p: 1, x0: 183, x1: 239, y: 571, s: 10.5, f: 'r', white: [179, 559, 243, 574.5] },
      ],
      sigs: [{ p: 0, cx: 154, y: 598, w: 100, h: 36 }, { p: 1, cx: 154, y: 517, w: 100, h: 36 }],
      stamps: [{ p: 0, cx: 154, y: 719, w: 62 }, { p: 1, cx: 154, y: 638, w: 62 }],
    },
    // ---- 94: updated affidavits C1/C2 + internal confirmation (7.12.2026, A4, signed in person before Eran):
    //      p0 notice C1, p1 affidavit C1, p2 notice C2, p3 affidavit C2, p4 confirmation.
    94: {
      key: 'updAffConfM', file: 'enc:doc', encFile: true, title: 'תצהירים מעודכנים ואישור קריאת המסמכים',
      confirm: 'קראתי את שני התצהירים ואת האישור במלואם, ואני מאשר שתוכנם נכון.',
      intro: 'אלה שני התצהירים המעודכנים לבית המשפט ואישור על קריאת המסמכים שהוגשו. קרא את כל העמודים, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". התאריך ייכנס אוטומטית.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 1, x0: 362, x1: 432, y: 506, s: 11.5, f: 'r', white: [359, 495, 436, 509.5] },
        { k: 'l_date2', auto: 'date', signed: true, p: 3, x0: 362, x1: 432, y: 416, s: 11.5, f: 'r', white: [359, 405, 436, 419.5] },
        { k: 'r_date', auto: 'date', signed: true, p: 4, x0: 407, x1: 477, y: 284.5, s: 11.5, f: 'r', white: [404, 273, 480, 288] },
        { k: 'm_date', auto: 'date', signed: true, p: 4, x0: 277, x1: 345, y: 590, s: 11.5, f: 'r', white: [269, 579, 348, 593.2] },
      ],
      sigs: [{ p: 1, cx: 154, y: 447, w: 100, h: 36 }, { p: 3, cx: 154, y: 357, w: 100, h: 36 }, { p: 4, cx: 154, y: 561, w: 100, h: 36 }],
      stamps: [{ p: 0, cx: 154, y: 410, w: 70 }, { p: 1, cx: 154, y: 578, w: 70 }, { p: 2, cx: 154, y: 392, w: 70 }, { p: 3, cx: 154, y: 488, w: 70 }, { p: 4, cx: 154, y: 614, w: 70 }],
    },
    // ---- 95: same as 94, confirmation with office logo (p4 shifted 41.5pt); updated affidavits C1/C2 + internal confirmation (7.12.2026, A4, signed in person before Eran):
    //      p0 notice C1, p1 affidavit C1, p2 notice C2, p3 affidavit C2, p4 confirmation.
    95: {
      key: 'updAffConfM2', file: 'enc:doc', encFile: true, title: 'תצהירים מעודכנים ואישור קריאת המסמכים',
      confirm: 'קראתי את שני התצהירים ואת האישור במלואם, ואני מאשר שתוכנם נכון.',
      intro: 'אלה שני התצהירים המעודכנים לבית המשפט ואישור על קריאת המסמכים שהוגשו. קרא את כל העמודים, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". התאריך ייכנס אוטומטית.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 1, x0: 362, x1: 432, y: 506, s: 11.5, f: 'r', white: [359, 495, 436, 509.5] },
        { k: 'l_date2', auto: 'date', signed: true, p: 3, x0: 362, x1: 432, y: 416, s: 11.5, f: 'r', white: [359, 405, 436, 419.5] },
        { k: 'r_date', auto: 'date', signed: true, p: 4, x0: 407, x1: 477, y: 326, s: 11.5, f: 'r', white: [404, 314.5, 480, 329.5] },
        { k: 'm_date', auto: 'date', signed: true, p: 4, x0: 277, x1: 345, y: 631.5, s: 11.5, f: 'r', white: [269, 620.5, 348, 634.7] },
      ],
      sigs: [{ p: 1, cx: 154, y: 447, w: 100, h: 36 }, { p: 3, cx: 154, y: 357, w: 100, h: 36 }, { p: 4, cx: 154, y: 602.5, w: 100, h: 36 }],
      stamps: [{ p: 0, cx: 154, y: 410, w: 70 }, { p: 1, cx: 154, y: 578, w: 70 }, { p: 2, cx: 154, y: 392, w: 70 }, { p: 3, cx: 154, y: 488, w: 70 }, { p: 4, cx: 154, y: 655.5, w: 70 }],
    },
    // ---- 96: as 95, confirmation with centred title and references block (p4 shifted 49.2pt); updated affidavits C1/C2 + internal confirmation (7.12.2026, A4, signed in person before Eran):
    //      p0 notice C1, p1 affidavit C1, p2 notice C2, p3 affidavit C2, p4 confirmation.
    96: {
      key: 'updAffConfM3', file: 'enc:doc', encFile: true, title: 'תצהירים מעודכנים ואישור קריאת המסמכים',
      confirm: 'קראתי את שני התצהירים ואת האישור במלואם, ואני מאשר שתוכנם נכון.',
      intro: 'אלה שני התצהירים המעודכנים לבית המשפט ואישור על קריאת המסמכים שהוגשו. קרא את כל העמודים, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". התאריך ייכנס אוטומטית.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 1, x0: 362, x1: 432, y: 506, s: 11.5, f: 'r', white: [359, 495, 436, 509.5] },
        { k: 'l_date2', auto: 'date', signed: true, p: 3, x0: 362, x1: 432, y: 416, s: 11.5, f: 'r', white: [359, 405, 436, 419.5] },
        { k: 'r_date', auto: 'date', signed: true, p: 4, x0: 407, x1: 477, y: 375.2, s: 11.5, f: 'r', white: [404, 363.7, 480, 378.7] },
        { k: 'm_date', auto: 'date', signed: true, p: 4, x0: 277, x1: 345, y: 680.7, s: 11.5, f: 'r', white: [269, 669.7, 348, 683.9] },
      ],
      sigs: [{ p: 1, cx: 154, y: 447, w: 100, h: 36 }, { p: 3, cx: 154, y: 357, w: 100, h: 36 }, { p: 4, cx: 154, y: 651.7, w: 100, h: 36 }],
      stamps: [{ p: 0, cx: 154, y: 410, w: 70 }, { p: 1, cx: 154, y: 578, w: 70 }, { p: 2, cx: 154, y: 392, w: 70 }, { p: 3, cx: 154, y: 488, w: 70 }, { p: 4, cx: 154, y: 704.7, w: 70 }],
    },
    // ---- 97: as 96, confirmation reworded (7.12.2026); updated affidavits C1/C2 + internal confirmation (7.12.2026, A4, signed in person before Eran):
    //      p0 notice C1, p1 affidavit C1, p2 notice C2, p3 affidavit C2, p4 confirmation.
    97: {
      key: 'updAffConfM4', file: 'enc:doc', encFile: true, title: 'תצהירים מעודכנים ואישור קריאת המסמכים',
      confirm: 'קראתי את שני התצהירים ואת האישור במלואם, ואני מאשר שתוכנם נכון.',
      intro: 'אלה שני התצהירים המעודכנים לבית המשפט ואישור על קריאת המסמכים שהוגשו. קרא את כל העמודים, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". התאריך ייכנס אוטומטית.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 1, x0: 362, x1: 432, y: 506, s: 11.5, f: 'r', white: [359, 495, 436, 509.5] },
        { k: 'l_date2', auto: 'date', signed: true, p: 3, x0: 362, x1: 432, y: 416, s: 11.5, f: 'r', white: [359, 405, 436, 419.5] },
        { k: 'r_date', auto: 'date', signed: true, p: 4, x0: 407, x1: 477, y: 357.2, s: 11.5, f: 'r', white: [404, 345.7, 480, 360.7] },
        { k: 'm_date', auto: 'date', signed: true, p: 4, x0: 203, x1: 271, y: 644.6, s: 11.5, f: 'r', white: [195, 633.6, 274, 647.8] },
      ],
      sigs: [{ p: 1, cx: 154, y: 447, w: 100, h: 36 }, { p: 3, cx: 154, y: 357, w: 100, h: 36 }, { p: 4, cx: 154, y: 615.7, w: 100, h: 36 }],
      stamps: [{ p: 0, cx: 154, y: 410, w: 70 }, { p: 1, cx: 154, y: 578, w: 70 }, { p: 2, cx: 154, y: 392, w: 70 }, { p: 3, cx: 154, y: 488, w: 70 }, { p: 4, cx: 154, y: 668.7, w: 70 }],
    },
    // ---- 98: as 97, confirmation reworded again, references under title (7.12.2026); updated affidavits C1/C2 + internal confirmation (7.12.2026, A4, signed in person before Eran):
    //      p0 notice C1, p1 affidavit C1, p2 notice C2, p3 affidavit C2, p4 confirmation.
    98: {
      key: 'updAffConfM5', file: 'enc:doc', encFile: true, title: 'תצהירים מעודכנים ואישור קריאת המסמכים',
      confirm: 'קראתי את שני התצהירים ואת האישור במלואם, ואני מאשר שתוכנם נכון.',
      intro: 'אלה שני התצהירים המעודכנים לבית המשפט ואישור על קריאת המסמכים שהוגשו. קרא את כל העמודים, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". התאריך ייכנס אוטומטית.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 1, x0: 362, x1: 432, y: 506, s: 11.5, f: 'r', white: [359, 495, 436, 509.5] },
        { k: 'l_date2', auto: 'date', signed: true, p: 3, x0: 362, x1: 432, y: 416, s: 11.5, f: 'r', white: [359, 405, 436, 419.5] },
        { k: 'r_date', auto: 'date', signed: true, p: 4, x0: 407, x1: 477, y: 367.4, s: 11.5, f: 'r', white: [404, 355.9, 480, 370.9] },
        { k: 'm_date', auto: 'date', signed: true, p: 4, x0: 364, x1: 432, y: 672.8, s: 11.5, f: 'r', white: [360, 661.8, 436, 676] },
      ],
      sigs: [{ p: 1, cx: 154, y: 447, w: 100, h: 36 }, { p: 3, cx: 154, y: 357, w: 100, h: 36 }, { p: 4, cx: 154, y: 643.9, w: 100, h: 36 }],
      stamps: [{ p: 0, cx: 154, y: 410, w: 70 }, { p: 1, cx: 154, y: 578, w: 70 }, { p: 2, cx: 154, y: 392, w: 70 }, { p: 3, cx: 154, y: 488, w: 70 }, { p: 4, cx: 154, y: 710, w: 62 }],
    },
    // ---- 99: notice + affidavit of a male Russian-speaking declarant (11.12.2026, Letter, 2 pages, enc:doc):
    //      p0 notice (lawyer block, stamp only), p1 affidavit + lawyer confirmation. Intro/confirm in Russian.
    99: {
      key: 'noticeAffRu', file: 'enc:doc', encFile: true, title: 'הודעה ותצהיר',
      confirm: 'Я прочитал весь документ и его перевод на русский язык, и подтверждаю, что содержание заявления верно.',
      intro: 'Это уведомление в суд и ваше письменное заявление под присягой (תצהיר). Прочитайте все страницы, поставьте галочку подтверждения, нажмите «חתימה» (подпись), распишитесь пальцем, затем нажмите «שלח לעורך הדין» (отправить адвокату). Дата добавится автоматически.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date', auto: 'date', signed: true, p: 1, x0: 376, x1: 448, y: 369, s: 11.5, f: 'r', white: [374, 357, 450, 373] },
        { k: 'c_label', fixed: 'תאריך החתימה הדיגיטלית:', signed: true, p: 1, x1: 540, y: 700, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_date', auto: 'date', signed: true, p: 1, x1: 413, y: 700, s: 10.5, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 1, cx: 162, y: 285, w: 100, h: 36 }],
      stamps: [{ p: 0, cx: 162, y: 556, w: 70 }, { p: 1, cx: 162, y: 457, w: 70 }],
    },
    // ---- 100: internal confirmation only (12.12.2026, A4, 1 page, enc:doc), signed by the client alone: no lawyer stamp.
    100: {
      key: 'confReadM', file: 'enc:doc', encFile: true, title: 'אישור קריאת המסמכים שהוגשו',
      confirm: 'קראתי את האישור במלואו, ואני מאשר שתוכנו נכון.',
      intro: 'זה האישור על קריאת המסמכים שהוגשו, שעליו לא חתמת בפגישה. קרא אותו, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". התאריך ייכנס אוטומטית.',
      fields: [
        { k: 'name', hidden: true },
        { k: 's_date', auto: 'date', signed: true, p: 0, x0: 102, x1: 170, y: 697, s: 11.5, f: 'r', white: [97, 686, 174, 700] },
      ],
      sigs: [{ p: 0, cx: 154, y: 662, w: 100, h: 36 }],
    },
    // ---- 101: additional request for decision + supporting affidavit (12.12.2026, Letter, 2 pages, enc:doc), signed in person before Eran:
    //      p0 request (lawyer block: stamp + auto date), p1 affidavit + lawyer confirmation ("personally known").
    101: {
      key: 'reqAffM', file: 'enc:doc', encFile: true, title: 'בקשה נוספת למתן החלטה ותצהיר',
      confirm: 'קראתי את הבקשה ואת התצהיר במלואם, ואני מאשר שתוכן התצהיר נכון.',
      intro: 'זו הבקשה הנוספת למתן החלטה בעניין הקשר עם בתך, והתצהיר שלך שתומך בה. קרא את שני העמודים, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". התאריך ייכנס אוטומטית.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'q_date', auto: 'date', signed: true, p: 0, al: 'r', x1: 509, y: 690, s: 11.5, f: 'r', white: [426, 679, 515, 694] },
        { k: 'l_date', auto: 'date', signed: true, p: 1, al: 'r', x1: 446, y: 446, s: 11.5, f: 'r', white: [363, 435, 452, 450] },
      ],
      sigs: [{ p: 1, cx: 162, y: 374, w: 100, h: 36 }],
      stamps: [{ p: 0, cx: 162, y: 655, w: 70 }, { p: 1, cx: 162, y: 519, w: 70 }],
    },
    // ---- 102: flight-compensation affidavit (FC-1094 layout), A4, two signers on ONE copy (two-step):
    // main declarant (female) on p2 line y 465.75 -> accompanying passenger (male) on line y 545.6 -> lawyer.
    // Dates (declarant line, attestation text, attestation box) replaced with the completion date; stamp on the lawyer line.
    102: {
      key: 'flAff2b', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה', twoStep: true,
      noun: 'התצהיר', nounTo: 'לתצהיר',
      hint2: 'קרא את התצהיר, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      parties: [
        { k: 'name', g: 'f',
          intro: 'זה התצהיר לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור ולחצי "חתימה". אחר כך לחצי "שלח ל{other} לחתימה" ובחרי את {other} בוואטסאפ. אחרי שגם הוא יחתום, התצהיר החתום יישלח לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          sigs: [{ p: 1, cx: 123.6, y: 464.5, w: 100, h: 30 }] },
        { k: 'name2', g: 'm',
          intro: '{other} כבר חתמה על התצהיר. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה שלך תיכנס במקום של הנוסע הנלווה.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשר שתוכנו נכון.',
          sigs: [{ p: 1, cx: 123.6, y: 544.4, w: 100, h: 30 }] },
      ],
      fields: [
        { k: 'name', hidden: true }, { k: 'name2', hidden: true },
        { k: 'd_date', auto: 'date', final: true, p: 1, x0: 454, x1: 512, y: 459, s: 11, f: 'r', white: [453, 449.5, 513.5, 462] },
        { k: 'l_date1', auto: 'date', final: true, p: 1, x0: 124.5, x1: 182.5, y: 638, s: 11, f: 'r', white: [124, 628.5, 183.5, 640.5] },
        { k: 'l_date2', auto: 'date', final: true, p: 1, x0: 438, x1: 496, y: 732.4, s: 11, f: 'r', white: [437.5, 723, 497, 735] },
      ],
      sigs: [],
      stamps: [{ p: 1, cx: 84, y: 753, w: 66 }],
    },
    // ---- 103: property claim (balancing) + status-quo application, 13.12.2026, Letter, 17 pages, enc:doc.
    // Client signs 3 lines: claim affidavit p10, application affidavit p15, self-undertaking p16. Date 15.12.2026 is
    // printed in the documents; Eran's attestation lines stay unsigned (he attests himself).
    103: {
      key: 'claimAppM', file: 'enc:doc', encFile: true, title: 'כתב תביעה לאיזון משאבים ובקשה לצו לשמירת המצב הקיים',
      confirm: 'קראתי את כתב התביעה ואת הבקשה במלואם, על כל עמודיהם, ואני מאשר שתוכן התצהירים נכון.',
      intro: 'אלה כתב התביעה לאיזון משאבים והבקשה לצו לשמירת המצב הקיים, עם התצהירים שלך וההתחייבות. חשוב מאוד: קרא את כל 17 העמודים לאט ובעיון, מילה במילה (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם משהו לא נכון או לא ברור, אל תחתום ותתקשר לעורך הדין. אם הכול נכון, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בשלושה מקומות.',
      fields: [
        { k: 'name', hidden: true },
      ],
      sigs: [{ p: 10, cx: 162, y: 265, w: 100, h: 36 }, { p: 15, cx: 162, y: 249, w: 100, h: 36 }, { p: 16, cx: 162, y: 257, w: 100, h: 36 }],
    },
    // ---- 104: בקשה למזונות זמניים,
    // A4, 5 עמודים, enc:doc. תצהיר ואישור בעמוד אינדקס 4. קואורדינטות מ-pdftotext -bbox.
    104: {
      key: 'vpZmani3', file: 'enc:doc', encFile: true, title: 'בקשה למזונות זמניים',
      confirm: "קראתי את המסמך כולו, על כל עמודיו, והבנתי את תוכנו, אף שהוא כתוב בעברית. אני מאשרת שתוכן ההצהרות בו נכון. / Am citit integral documentul, la toate paginile, și am înțeles conținutul lui, deși este redactat în limba ebraică. Confirm că declarațiile din el sunt adevărate.",
      intro: "זו הבקשה למזונות זמניים לקטין, בנוסח מעודכן. קראי את כל העמודים במלואם (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי \"חתימה\" ואז \"שלח לעורך הדין\". / Aceasta este cererea de pensie de întreținere provizorie pentru copil, în versiunea actualizată. Citiți integral toate paginile (puteți deschide pe tot ecranul cu butonul de sub document), bifați căsuța de confirmare, apăsați \"חתימה\" și apoi \"שלח לעורך הדין\".",
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 4, x0: 248, x1: 308.4, y: 313.6, s: 10.5, f: 'r', white: [248, 302.5, 308.4, 317.5] },
      ],
      sigs: [{ p: 4, cx: 153.7, y: 239.5, w: 100, h: 38 }],
      stamps: [{ p: 4, cx: 115.8, y: 406.5, w: 68 }],
    },
    105: {
      key: 'fullM105', file: 'enc:doc', encFile: true, title: 'תגובה לעדכון בעניין מרכז הקשר, כולל תצהיר ונספחים',
      confirm: 'קראתי את כל המסמך במלואו, על כל עמודיו, ואני מאשר שתוכן התצהיר נכון.',
      intro: 'זה המסמך המלא שיוגש לבית המשפט: התגובה, התצהיר שלך והנספחים. קרא את כל העמודים עד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם כל העובדות נכונות, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בתצהיר. אם משהו לא נכון, אל תחתום ותכתוב לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 4, x0: 207, x1: 279, y: 418, s: 10.5, f: 'r', white: [205, 407, 281, 422] },
        { k: 'c_line', fixed: 'המצהיר אישר, לפני חתימתו, כי קרא את כל המסמך במלואו, על כל עמודיו, וכי תוכן תצהירו נכון.', signed: true,
          p: 4, x1: 540, y: 690, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_label', fixed: 'תאריך החתימה הדיגיטלית:', signed: true, p: 4, x1: 540, y: 706, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_date', auto: 'date', signed: true, p: 4, x1: 413, y: 706, s: 10.5, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 4, cx: 162, y: 349, w: 95, h: 38 }],
      stamps: [{ p: 4, cx: 162, y: 497, w: 68 }],
    },
    // ---- 106: family-court claim with affidavit and form 3, male declarant (Letter, 12 pages, enc:doc). Client signs the
    // affidavit (page index 9) and the form 3 declaration (page index 11). The lawyer attests separately: no stamp here.
    106: {
      key: 'claimF3M', file: 'enc:doc', encFile: true, title: 'כתב תביעה, תצהיר והרצאת פרטים (טופס 3)',
      confirm: 'קראתי את כתב התביעה, את התצהיר ואת טופס 3 במלואם, על כל עמודיהם, ואני מאשר שתוכנם נכון.',
      intro: 'אלה כתב התביעה, התצהיר שלך וטופס 3 (הרצאת פרטים). קרא את כל 12 העמודים בעיון, מההתחלה ועד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם משהו לא נכון או לא ברור, אל תחתום ותכתוב לעורך הדין. אם הכול נכון, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בתצהיר ובטופס 3.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_line', fixed: 'המצהיר אישר, לפני חתימתו, כי קרא את כתב התביעה, את התצהיר ואת טופס 3 במלואם, וכי תוכנם נכון.', signed: true,
          p: 9, x1: 540, y: 640, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_label', fixed: 'תאריך החתימה הדיגיטלית:', signed: true, p: 9, x1: 540, y: 656, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_date', auto: 'date', signed: true, p: 9, x1: 413, y: 656, s: 10.5, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 9, cx: 162, y: 326, w: 95, h: 34 }, { p: 11, cx: 162, y: 554, w: 95, h: 30 }],
    },
    // ---- 107: response with affidavit, male declarant (Letter, 7 pages, enc:doc). Client signs the affidavit only
    // (page index 6). The lawyer attests separately at the office: no date and no stamp here.
    107: {
      key: 'fullM107', file: 'enc:doc', encFile: true, title: 'תגובה לבית המשפט, כולל תצהיר',
      confirm: 'קראתי את כל המסמך במלואו, על כל עמודיו, ואני מאשר שתוכן התצהיר נכון.',
      intro: 'זה המסמך המלא שיוגש לבית המשפט: התגובה, ואחריה התצהיר שלך בעמוד 7. קרא את כל העמודים עד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם הכול נכון, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בתצהיר. אם משהו לא נכון או לא ברור, אל תחתום ותכתוב לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_line', fixed: 'המצהיר אישר, לפני חתימתו, כי קרא את כל המסמך במלואו, על כל עמודיו, וכי תוכן תצהירו נכון.', signed: true,
          p: 6, x1: 540, y: 680, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_label', fixed: 'תאריך החתימה הדיגיטלית:', signed: true, p: 6, x1: 540, y: 696, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_date', auto: 'date', signed: true, p: 6, x1: 413, y: 696, s: 10.5, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 6, cx: 162, y: 424, w: 95, h: 34 }],
    },
    // ---- 108: flight-compensation affidavit, tall-p2 layout: p2 (index 1) is 595x1151.6;
    // declarant line at y 879.6 (x 48.8-198.5), lawyer line at y 1086. sign-core measures y with the FIRST page's height
    // (841.94), so y here = top-y on p2 minus 309.63 (= 1151.57 - 841.94).
    108: {
      key: 'flAffR2', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה',
      confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
      intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס במקום של המצהירה.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'd_lbl', fixed: 'נחתם דיגיטלית ביום', signed: true, p: 1, x1: 198.5, y: 604.4, s: 9, al: 'r', f: 'r' },
        { k: 'd_date', auto: 'date', signed: true, p: 1, x1: 118, y: 604.4, s: 9, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 1, cx: 123.6, y: 567.9, w: 100, h: 32 }],
      stamps: [{ p: 1, cx: 140, y: 774.4, w: 62 }],
    },
    // ---- 109: short response with affidavit, male declarant (Letter, 3 pages, enc:doc). Client signs the affidavit only
    // (page index 2). The lawyer attests separately at the office: no date and no stamp here.
    109: {
      key: 'fullM109', file: 'enc:doc', encFile: true, title: 'תגובה לבית המשפט, כולל תצהיר',
      confirm: 'קראתי את כל המסמך במלואו, על כל עמודיו, ואני מאשר שתוכן התצהיר נכון.',
      intro: 'זה המסמך המלא שיוגש לבית המשפט: התגובה, ואחריה התצהיר שלך בעמוד 3. קרא את כל העמודים עד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם הכול נכון, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה תיכנס בתצהיר. אם משהו לא נכון או לא ברור, אל תחתום ותתקשר לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_line', fixed: 'המצהיר אישר, לפני חתימתו, כי קרא את כל המסמך במלואו, על כל עמודיו, וכי תוכן תצהירו נכון.', signed: true,
          p: 2, x1: 540, y: 640, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_label', fixed: 'תאריך החתימה הדיגיטלית:', signed: true, p: 2, x1: 540, y: 656, s: 10.5, al: 'r', f: 'r' },
        { k: 'c_date', auto: 'date', signed: true, p: 2, x1: 413, y: 656, s: 10.5, al: 'r', f: 'r' },
      ],
      sigs: [{ p: 2, cx: 162, y: 330, w: 95, h: 34 }],
    },
    // ---- 110: כתב תביעה למזונות (8 עמ', תצהיר בעמ' 8) + טופס 4 (4 עמ', תצהיר בעמ' 12). Letter.
    110: {
      key: 'mezClaimF4', file: 'enc:doc', encFile: true, title: 'כתב תביעה למזונות, תצהיר והרצאת פרטים',
      confirm: 'קראתי את כתב התביעה ואת הרצאת הפרטים במלואם, על כל עמודיהם, ואני מאשרת שכל העובדות בהם נכונות. ידוע לי שאני חותמת על תצהיר, ושאם לא אומר את האמת אהיה צפויה לעונשים הקבועים בחוק.',
      intro: 'זו הגרסה המעודכנת של תביעת המזונות, עם התשובות ששלחת והסכום החדש, ואחריה הרצאת הפרטים (טופס 4). קראי את כל העמודים עד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). החתימה שלך תיכנס בשני מקומות: בתצהיר בעמוד 8 ובתצהיר שבסוף הרצאת הפרטים, בעמוד 12. אם כל העובדות נכונות, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 7, x0: 250, x1: 310, y: 302.2, s: 10.5, f: 'r', white: [249.5, 290.9, 311.5, 305.7] },
        { k: 'l_date2', auto: 'date', signed: true, p: 11, x0: 233.6, x1: 289, y: 428.8, s: 10.5, f: 'r', white: [232.5, 418.5, 290, 432.3] },
      ],
      sigs: [{ p: 7, cx: 162, y: 231.9, w: 100, h: 38 }, { p: 11, cx: 214.6, y: 373.3, w: 100, h: 38 }],
      stamps: [{ p: 7, cx: 162, y: 364.4, w: 68 }, { p: 11, cx: 214.6, y: 534.8, w: 68 }],
    },
    // ---- 111: family-court claim with affidavit and form 3, plus a discovery motion with affidavit and a secrecy waiver,
    // male declarant (Letter, 18 pages, enc:doc). Client signs page indexes 10, 12, 16, 17. The lawyer attests separately.
    111: {
      key: 'claimF3Disc', file: 'enc:doc', encFile: true, title: 'כתב תביעה, הרצאת פרטים, בקשה לגילוי מסמכים וכתב ויתור על סודיות',
      confirm: 'קראתי את כל המסמכים במלואם, על כל 18 העמודים, ואני מאשר שתוכנם נכון.',
      intro: 'כאן 4 מסמכים ברצף: כתב התביעה והתצהיר שלך (עמודים 1 עד 11), הרצאת פרטים (12 ו-13), בקשה לגילוי מסמכים והתצהיר שלך (14 עד 17), וכתב ויתור על סודיות כדי שעורך הדין יקבל את המסמכים הכספיים שלך (18). קרא הכול בעיון, מההתחלה ועד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם משהו לא נכון או לא ברור, אל תחתום ותתקשר לעורך הדין. אם הכול נכון, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה והתאריך ייכנסו לבד בכל המקומות.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'l_date1', auto: 'date', signed: true, p: 10, x0: 443.4, x1: 503.8, y: 296.2, s: 11, f: 'r', white: [443, 286, 504.2, 300] },
        { k: 'l_date0', auto: 'date', signed: true, p: 11, x0: 443.4, x1: 503.8, y: 101.9, s: 11, f: 'r', white: [466, 92, 504.2, 106] },
        { k: 'l_date2', auto: 'date', signed: true, p: 16, x0: 443.4, x1: 503.8, y: 319.9, s: 11, f: 'r', white: [443, 309.7, 504.2, 323.7] },
        { k: 'l_date3', auto: 'date', signed: true, p: 17, x0: 443.4, x1: 503.8, y: 300.2, s: 11, f: 'r', white: [443, 290, 504.2, 304] },
      ],
      sigs: [{ p: 10, cx: 162, y: 327, w: 95, h: 34 }, { p: 12, cx: 162, y: 555, w: 95, h: 30 }, { p: 16, cx: 162, y: 350.7, w: 95, h: 34 }, { p: 17, cx: 162, y: 331, w: 95, h: 34 }],
    },
    112: {
      key: 'claimAff11', file: 'enc:doc', encFile: true, title: 'כתב תביעה ותצהיר, נוסח מעודכן',
      confirm: 'קראתי את כתב התביעה ואת התצהיר במלואם, על כל 11 העמודים, ואני מאשר שתוכנם נכון.',
      intro: 'כאן כתב התביעה בנוסח המעודכן, והתצהיר שלך בעמוד 11. קרא הכול בעיון, מההתחלה ועד הסוף (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אם משהו לא נכון או לא ברור, אל תחתום ותתקשר לעורך הדין. אם הכול נכון, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". החתימה והתאריך ייכנסו לבד במקום הנכון.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'sign_date', auto: 'date', signed: true, p: 10, x0: 443.4, x1: 503.8, y: 296.2, s: 11, f: 'r', white: [443, 286, 504.2, 300] },
      ],
      sigs: [{ p: 10, cx: 162, y: 327, w: 95, h: 34 }],
    },
    113: {
      key: 'claimDiscVideo', file: 'enc:doc', encFile: true, title: 'כתב תביעה ובקשה לגילוי מסמכים, כולל תצהירים',
      confirm: 'קראתי את כל המסמכים במלואם, על כל 16 העמודים, ואני מאשר שתוכנם נכון. אני חותם עכשיו, בזמן שיחת הווידאו עם עורך הדין.',
      intro: 'כאן כתב התביעה והתצהיר שלך (עמודים 1 עד 11), הבקשה לגילוי מסמכים והתצהיר שלך (12 עד 15), וכתב ויתור על סודיות כדי שעורך הדין יקבל את המסמכים הכספיים שלך (16). קרא הכול לפני שיחת הווידאו (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אל תחתום לפני השיחה. בזמן השיחה, כשעורך הדין יבקש, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון או לא ברור, אל תחתום ואמור זאת לעורך הדין. החתימה והתאריך ייכנסו לבד בכל המקומות.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'sign_date1', auto: 'date', signed: true, p: 10, x0: 443.4, x1: 503.8, y: 296.2, s: 11, f: 'r', white: [443, 286.0, 504.2, 300.0] },
        { k: 'sign_date2', auto: 'date', signed: true, p: 14, x0: 443.4, x1: 503.8, y: 319.9, s: 11, f: 'r', white: [443, 309.7, 504.2, 323.7] },
        { k: 'sign_date3', auto: 'date', signed: true, p: 15, x0: 443.4, x1: 503.8, y: 300.2, s: 11, f: 'r', white: [443, 290.0, 504.2, 304.0] },
      ],
      sigs: [{ p: 10, cx: 162, y: 327, w: 95, h: 34 }, { p: 10, cx: 433, y: 595, w: 60, h: 20 }, { p: 14, cx: 162, y: 350.7, w: 95, h: 34 }, { p: 14, cx: 433, y: 618.7, w: 60, h: 20 }, { p: 15, cx: 162, y: 331, w: 95, h: 34 }],
    },
    114: {
      key: 'claimDiscVideo2', file: 'enc:doc', encFile: true, title: 'כתב תביעה ובקשה לגילוי מסמכים, כולל תצהירים',
      confirm: 'קראתי את כל המסמכים במלואם, על כל 16 העמודים, ואני מאשר שתוכנם נכון. אני חותם עכשיו, בזמן שיחת הווידאו עם עורך הדין.',
      intro: 'כאן כתב התביעה והתצהיר שלך (עמודים 1 עד 11), הבקשה לגילוי מסמכים והתצהיר שלך (12 עד 15), וכתב ויתור על סודיות כדי שעורך הדין יקבל את המסמכים הכספיים שלך (16). קרא הכול לפני שיחת הווידאו (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אל תחתום לפני השיחה. בזמן השיחה, כשעורך הדין יבקש, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון או לא ברור, אל תחתום ואמור זאת לעורך הדין. החתימה והתאריך ייכנסו לבד בכל המקומות.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'sign_date1', auto: 'date', signed: true, p: 10, x0: 443.4, x1: 503.8, y: 296.2, s: 11, f: 'r', white: [443, 286.0, 504.2, 300.0] },
        { k: 'sign_date2', auto: 'date', signed: true, p: 14, x0: 443.4, x1: 503.8, y: 319.9, s: 11, f: 'r', white: [443, 309.7, 504.2, 323.7] },
        { k: 'sign_date3', auto: 'date', signed: true, p: 15, x0: 443.4, x1: 503.8, y: 300.2, s: 11, f: 'r', white: [443, 290.0, 504.2, 304.0] },
      ],
      sigs: [{ p: 10, cx: 162, y: 327, w: 95, h: 34 }, { p: 14, cx: 162, y: 350.7, w: 95, h: 34 }, { p: 15, cx: 162, y: 331, w: 95, h: 34 }],
    },
    // ---- 115: affidavit, two female signers, tall second page, date line per signer. Attestation is filled at the office.
    115: {
      key: 'flAff2c', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה', twoStep: true,
      noun: 'התצהיר', nounTo: 'לתצהיר',
      hint2: 'קראי את התצהיר, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין".',
      parties: [
        { k: 'name', g: 'f',
          intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור ולחצי "חתימה". אחר כך לחצי "שלח ל{next} לחתימה" ובחרי את {next} בוואטסאפ. אחרי שגם היא תחתום, התצהיר החתום יישלח לעורך הדין. אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          dateLine: { p: 1, cx: 481, y: 450 },
          sigs: [{ p: 1, cx: 123.7, y: 471.2, w: 100, h: 34 }] },
        { k: 'name2', g: 'f',
          intro: '{prev} כבר חתמה על התצהיר. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". החתימה שלך תיכנס במקום של הנוסעת הנלווית. אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          dateLine: { p: 1, cx: 273, y: 569.4 },
          sigs: [{ p: 1, cx: 123.7, y: 569.4, w: 100, h: 34 }] },
      ],
      fields: [
        { k: 'name', hidden: true }, { k: 'name2', hidden: true },
        { k: 'l_date1', auto: 'date', final: true, p: 1, x0: 160.8, x1: 210, y: 664.2, s: 9.2, f: 'r' },
        { k: 'l_date2', auto: 'date', final: true, p: 1, x0: 447.6, x1: 497.4, y: 757.6, s: 9.2, f: 'r' },
      ],
      sigs: [],
      stamps: [{ p: 1, cx: 139.5, y: 776.3, w: 62 }],
    },
    // ---- 116: affidavit, three signers (f, m, m), tall second page, date line per signer. Attestation is filled at the office.
    116: {
      key: 'flAff3c', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה', twoStep: true,
      noun: 'התצהיר', nounTo: 'לתצהיר',
      hint2: 'קרא את התצהיר, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      parties: [
        { k: 'name', g: 'f',
          intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור ולחצי "חתימה". אחר כך לחצי "שלח ל{next} לחתימה" ובחרי את {next} בוואטסאפ. אחרי שכל הנוסעים יחתמו, התצהיר החתום יישלח לעורך הדין. אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          dateLine: { p: 1, cx: 496, y: 422 },
          sigs: [{ p: 1, cx: 93, y: 440.4, w: 100, h: 32 }] },
        { k: 'name2', g: 'm',
          hint: 'קרא את התצהיר, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח ל{next} לחתימה".',
          intro: '{prev} כבר חתמה על התצהיר. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור ולחץ "חתימה". אחר כך לחץ "שלח ל{next} לחתימה" ובחר את {next} בוואטסאפ. אם משהו לא נכון, אל תחתום ותכתוב לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשר שתוכנו נכון.',
          dateLine: { p: 1, cx: 232, y: 525.4 },
          sigs: [{ p: 1, cx: 93, y: 525.4, w: 100, h: 32 }] },
        { k: 'name3', g: 'm',
          intro: 'שאר הנוסעים כבר חתמו על התצהיר. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתום ותכתוב לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשר שתוכנו נכון.',
          dateLine: { p: 1, cx: 232, y: 610.4 },
          sigs: [{ p: 1, cx: 93, y: 610.4, w: 100, h: 32 }] },
      ],
      fields: [
        { k: 'name', hidden: true }, { k: 'name2', hidden: true }, { k: 'name3', hidden: true },
        { k: 'l_date1', auto: 'date', final: true, p: 1, x0: 152.3, x1: 214.3, y: 698, s: 10.5, f: 'r' },
        { k: 'l_date2', auto: 'date', final: true, p: 1, x0: 450.4, x1: 512.4, y: 780, s: 10.5, f: 'r' },
      ],
      sigs: [],
      stamps: [{ p: 1, cx: 105.7, y: 808, w: 62 }],
    },
    // ---- 117: affidavit, signers mf, tall second page (1087pt), date line per signer. Attestation is filled at the office.
    117: {
      key: 'flAffMF', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה', twoStep: true,
      noun: 'התצהיר', nounTo: 'לתצהיר',
      hint2: 'קראי את התצהיר, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין".',
      parties: [
        { k: 'name', g: 'm',
          intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה". אחר כך לחץ "שלח ל{next} לחתימה" ובחר את {next} בוואטסאפ. אם משהו לא נכון, אל תחתום ותכתוב לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשר שתוכנו נכון.',
          dateLine: { p: 1, cx: 496, y: 507.0 },
          sigs: [{ p: 1, cx: 93, y: 525.4, w: 100, h: 32 }] },
        { k: 'name2', g: 'f',
          intro: '{prev} כבר חתם על התצהיר. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          dateLine: { p: 1, cx: 232, y: 610.4 },
          sigs: [{ p: 1, cx: 93, y: 610.4, w: 100, h: 32 }] },
      ],
      fields: [
        { k: 'name', hidden: true }, { k: 'name2', hidden: true },
        { k: 'l_date1', auto: 'date', final: true, p: 1, x0: 156.6, x1: 218.6, y: 697.9, s: 10.5, f: 'r' },
        { k: 'l_date2', auto: 'date', final: true, p: 1, x0: 450.4, x1: 512.4, y: 779.9, s: 10.5, f: 'r' },
      ],
      sigs: [],
      stamps: [{ p: 1, cx: 105.7, y: 807.9, w: 62 }],
    },
    // ---- 118: affidavit, signers fm, tall second page (1087pt), date line per signer. Attestation is filled at the office.
    118: {
      key: 'flAffFM', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה', twoStep: true,
      noun: 'התצהיר', nounTo: 'לתצהיר',
      hint2: 'קרא את התצהיר, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      parties: [
        { k: 'name', g: 'f',
          intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה". אחר כך לחצי "שלח ל{next} לחתימה" ובחרי את {next} בוואטסאפ. אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          dateLine: { p: 1, cx: 496, y: 507.0 },
          sigs: [{ p: 1, cx: 93, y: 525.4, w: 100, h: 32 }] },
        { k: 'name2', g: 'm',
          intro: '{prev} כבר חתמה על התצהיר. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתום ותכתוב לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשר שתוכנו נכון.',
          dateLine: { p: 1, cx: 232, y: 610.4 },
          sigs: [{ p: 1, cx: 93, y: 610.4, w: 100, h: 32 }] },
      ],
      fields: [
        { k: 'name', hidden: true }, { k: 'name2', hidden: true },
        { k: 'l_date1', auto: 'date', final: true, p: 1, x0: 156.6, x1: 218.6, y: 697.9, s: 10.5, f: 'r' },
        { k: 'l_date2', auto: 'date', final: true, p: 1, x0: 450.4, x1: 512.4, y: 779.9, s: 10.5, f: 'r' },
      ],
      sigs: [],
      stamps: [{ p: 1, cx: 105.7, y: 807.9, w: 62 }],
    },
    // ---- 125: like 122 (one signer, f), but the signature goes to the lawyer inside a WhatsApp link - no file to attach.
    125: {
      key: 'flAff1FL', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה', twoStep: true,
      noun: 'התצהיר', nounTo: 'לתצהיר',
      parties: [
        { k: 'name', g: 'f',
          intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". ייפתח וואטסאפ עם הודעה מוכנה, ונשאר רק ללחוץ על השליחה. אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          sigs: [{ p: 1, cx: 93, y: 610.4, w: 100, h: 32 }] },
      ],
      fields: [
        { k: 'name', hidden: true },
        { k: 'd_date', auto: 'date', final: true, p: 1, x0: 455, x1: 523, y: 590.6, s: 10.5, f: 'r' },
      ],
      sigs: [],
      stamps: [{ p: 1, cx: 105.7, y: 807.9, w: 62 }],
    },
    // ---- 126: like 125, for a man: the signature goes to the lawyer inside a WhatsApp link - no file to attach.
    126: {
      key: 'flAff1ML', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה', twoStep: true,
      noun: 'התצהיר', nounTo: 'לתצהיר',
      parties: [
        { k: 'name', g: 'm',
          intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". ייפתח וואטסאפ עם הודעה מוכנה, ונשאר רק ללחוץ על השליחה. אם משהו לא נכון, אל תחתום ותכתוב לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשר שתוכנו נכון.',
          sigs: [{ p: 1, cx: 93, y: 610.4, w: 100, h: 32 }] },
      ],
      fields: [
        { k: 'name', hidden: true },
        { k: 'd_date', auto: 'date', final: true, p: 1, x0: 455, x1: 523, y: 590.6, s: 10.5, f: 'r' },
      ],
      sigs: [],
      stamps: [{ p: 1, cx: 105.7, y: 807.9, w: 62 }],
    },
    124: {
      key: 'flAffFF', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה', twoStep: true,
      noun: 'התצהיר', nounTo: 'לתצהיר',
      hint2: 'קראי את התצהיר, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין".',
      parties: [
        { k: 'name', g: 'f',
          intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה". אחר כך לחצי "שלח ל{next} לחתימה" ובחרי את {next} בוואטסאפ. אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          dateLine: { p: 1, cx: 496, y: 507.0 },
          sigs: [{ p: 1, cx: 93, y: 525.4, w: 100, h: 32 }] },
        { k: 'name2', g: 'f',
          intro: '{prev} כבר חתמה על התצהיר. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          dateLine: { p: 1, cx: 232, y: 610.4 },
          sigs: [{ p: 1, cx: 93, y: 610.4, w: 100, h: 32 }] },
      ],
      fields: [
        { k: 'name', hidden: true }, { k: 'name2', hidden: true },
        { k: 'l_date1', auto: 'date', final: true, p: 1, x0: 156.6, x1: 218.6, y: 697.9, s: 10.5, f: 'r' },
        { k: 'l_date2', auto: 'date', final: true, p: 1, x0: 450.4, x1: 512.4, y: 779.9, s: 10.5, f: 'r' },
      ],
      sigs: [],
      stamps: [{ p: 1, cx: 105.7, y: 807.9, w: 62 }],
    },
    // ---- 119: affidavit, signers ffm, tall second page (1172pt), date line per signer. Attestation is filled at the office.
    119: {
      key: 'flAffFFM', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה', twoStep: true,
      noun: 'התצהיר', nounTo: 'לתצהיר',
      hint2: 'קרא את התצהיר, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      parties: [
        { k: 'name', g: 'f',
          intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה". אחר כך לחצי "שלח ל{next} לחתימה" ובחרי את {next} בוואטסאפ. אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          dateLine: { p: 1, cx: 496, y: 422.0 },
          sigs: [{ p: 1, cx: 93, y: 440.4, w: 100, h: 32 }] },
        { k: 'name2', g: 'f',
          hint: 'קראי את התצהיר, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח ל{next} לחתימה".',
          intro: '{prev} כבר חתמה על התצהיר. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה". אחר כך לחצי "שלח ל{next} לחתימה" ובחרי את {next} בוואטסאפ. אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
          dateLine: { p: 1, cx: 232, y: 525.4 },
          sigs: [{ p: 1, cx: 93, y: 525.4, w: 100, h: 32 }] },
        { k: 'name3', g: 'm',
          intro: 'הנוסעים שלפניך כבר חתמו על התצהיר. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתום ותכתוב לעורך הדין.',
          confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשר שתוכנו נכון.',
          dateLine: { p: 1, cx: 232, y: 610.4 },
          sigs: [{ p: 1, cx: 93, y: 610.4, w: 100, h: 32 }] },
      ],
      fields: [
        { k: 'name', hidden: true }, { k: 'name2', hidden: true }, { k: 'name3', hidden: true },
        { k: 'l_date1', auto: 'date', final: true, p: 1, x0: 156.6, x1: 218.6, y: 697.9, s: 10.5, f: 'r' },
        { k: 'l_date2', auto: 'date', final: true, p: 1, x0: 450.4, x1: 512.4, y: 779.9, s: 10.5, f: 'r' },
      ],
      sigs: [],
      stamps: [{ p: 1, cx: 105.7, y: 807.9, w: 62 }],
    },
    120: {
      key: 'poaFlFM', file: 'enc:doc', encFile: true, title: 'ייפוי כוח - ביטול טיסה', twoStep: true,
      noun: 'ייפוי הכוח', nounTo: 'לייפוי הכוח',
      hint2: 'קרא את ייפוי הכוח, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין".',
      parties: [
        { k: 'name', g: 'f',
          intro: 'אלה ייפויי הכוח לתביעה נגד אל על. העמוד הראשון שלך והעמוד השני של {next}. קראי אותם (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור ולחצי "חתימה". אחר כך לחצי "שלח ל{next} לחתימה" ובחרי את {next} בוואטסאפ. אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
          confirm: 'קראתי את ייפוי הכוח שלי ואני מסכימה לתוכנו.',
          dateLine: { p: 0, cx: 440, y: 717 },
          sigs: [{ p: 0, cx: 405, y: 750, w: 110, h: 32 }] },
        { k: 'name2', g: 'm',
          intro: '{prev} כבר חתמה. העמוד השני הוא ייפוי הכוח שלך. קרא אותו (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתום ותכתוב לעורך הדין.',
          confirm: 'קראתי את ייפוי הכוח שלי ואני מסכים לתוכנו.',
          dateLine: { p: 1, cx: 440, y: 717 },
          sigs: [{ p: 1, cx: 405, y: 750, w: 110, h: 32 }] },
      ],
      fields: [{ k: 'name', hidden: true }, { k: 'name2', hidden: true }],
      sigs: [],
      stamps: [{ p: 0, cx: 120, y: 751, w: 62 }, { p: 1, cx: 120, y: 751, w: 62 }],
    },
    // ---- 121: family-court claim, affidavit and form 3, discovery motion, secrecy waiver, preservation motion with affidavit and
    // undertaking (Letter, 22 pages, enc:doc). One signature, six places. Signed during a video call; the lawyer attests separately.
    121: {
      key: 'claimSet22Video', file: 'enc:doc', encFile: true, title: 'כתב תביעה ושתי בקשות, כולל תצהירים',
      confirm: 'קראתי את כל המסמכים במלואם, על כל 22 העמודים, ואני מאשר שתוכנם נכון. אני חותם עכשיו, בזמן שיחת הווידאו עם עורך הדין.',
      intro: 'כאן כתב התביעה והתצהיר שלך (עמודים 1 עד 11), הרצאת פרטים (12 ו-13), בקשה לגילוי מסמכים והתצהיר שלך (14 עד 17), כתב ויתור על סודיות כדי שעורך הדין יקבל את המסמכים הכספיים שלך (18), ובקשה לשמירת זכויות עם תצהיר והתחייבות (19 עד 22). שים לב, בעמוד 22 אתה מתחייב לפצות על נזק אם הצו יינתן ואחר כך יבוטל. קרא הכול לפני שיחת הווידאו (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך). אל תחתום לפני השיחה. בזמן השיחה, כשעורך הדין יבקש, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון או לא ברור, אל תחתום ואמור זאת לעורך הדין. החתימה והתאריך ייכנסו לבד בכל המקומות.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'sign_date1', auto: 'date', signed: true, p: 10, x0: 443.4, x1: 503.8, y: 296.2, s: 11, f: 'r', white: [443, 286.0, 504.2, 300.0] },
        { k: 'sign_date2', auto: 'date', signed: true, p: 11, x0: 443.4, x1: 503.8, y: 101.9, s: 11, f: 'r', white: [466, 92.0, 504.2, 106.0] },
        { k: 'sign_date3', auto: 'date', signed: true, p: 16, x0: 443.4, x1: 503.8, y: 319.9, s: 11, f: 'r', white: [443, 309.7, 504.2, 323.7] },
        { k: 'sign_date4', auto: 'date', signed: true, p: 17, x0: 443.4, x1: 503.8, y: 300.2, s: 11, f: 'r', white: [443, 290.0, 504.2, 304.0] },
        { k: 'sign_date5', auto: 'date', signed: true, p: 20, x0: 443.4, x1: 503.8, y: 237.1, s: 11, f: 'r', white: [443, 226.9, 504.2, 240.9] },
        { k: 'sign_date6', auto: 'date', signed: true, p: 21, x0: 443.4, x1: 503.8, y: 227.1, s: 11, f: 'r', white: [443, 216.9, 504.2, 230.9] },
      ],
      sigs: [{ p: 10, cx: 162, y: 327, w: 95, h: 34 }, { p: 12, cx: 162, y: 555, w: 95, h: 30 }, { p: 16, cx: 162, y: 350.7, w: 95, h: 34 }, { p: 17, cx: 162, y: 331, w: 95, h: 34 }, { p: 20, cx: 162, y: 267.9, w: 95, h: 34 }, { p: 21, cx: 162, y: 257.9, w: 95, h: 34 }],
    },
    // ---- 122: affidavit, one signer (f), tall second page (1002pt). Attestation is filled at the office.
    122: {
      key: 'flAff1F', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה',
      confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשרת שתוכנו נכון.',
      intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קראי את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתמי ותכתבי לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'd_date', auto: 'date', signed: true, p: 1, x0: 455, x1: 523, y: 590.6, s: 10.5, f: 'r' },
      ],
      sigs: [{ p: 1, cx: 93, y: 610.4, w: 100, h: 32 }],
      stamps: [{ p: 1, cx: 105.7, y: 807.9, w: 62 }],
    },
    // ---- 123: affidavit, one signer (m), tall second page (1002pt). Attestation is filled at the office.
    123: {
      key: 'flAff1M', file: 'enc:doc', encFile: true, title: 'תצהיר דרישת פיצוי - ביטול טיסה',
      confirm: 'קראתי את התצהיר במלואו, על כל עמודיו, ואני מאשר שתוכנו נכון.',
      intro: 'זה התצהיר המתוקן לתביעה נגד אל על, עם הנספחים. קרא את כל העמודים (אפשר לפתוח במסך מלא בכפתור שמתחת למסמך), סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתום ותכתוב לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'd_date', auto: 'date', signed: true, p: 1, x0: 455, x1: 523, y: 590.6, s: 10.5, f: 'r' },
      ],
      sigs: [{ p: 1, cx: 93, y: 610.4, w: 100, h: 32 }],
      stamps: [{ p: 1, cx: 105.7, y: 807.9, w: 62 }],
    },
    // ---- 127-128: one-page affidavit signed at the office in front of the lawyer (woman / man).
    127: {
      key: 'affOffF', file: 'enc:doc', encFile: true, title: 'תצהיר לבית המשפט',
      confirm: 'קראתי את התצהיר במלואו, ואני מאשרת שתוכנו נכון.',
      intro: 'זה התצהיר לחתימה במשרד, בנוכחות עורך הדין. קראי אותו במלואו, סמני את תיבת האישור, לחצי "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתמי ותאמרי לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_date', auto: 'date', signed: true, x0: 443, x1: 527, y: 367, s: 11, f: 'r' },
        { k: 'l_date1', auto: 'date', signed: true, x0: 201, x1: 280, y: 449.5, s: 11, f: 'r' },
      ],
      sigs: [{ cx: 162, y: 369, w: 100, h: 36 }],
      stamps: [{ cx: 162, y: 534, w: 68 }],
    },
    128: {
      key: 'affOffM', file: 'enc:doc', encFile: true, title: 'תצהיר לבית המשפט',
      confirm: 'קראתי את התצהיר במלואו, ואני מאשר שתוכנו נכון.',
      intro: 'זה התצהיר לחתימה במשרד, בנוכחות עורך הדין. קרא אותו במלואו, סמן את תיבת האישור, לחץ "חתימה" ואז "שלח לעורך הדין". אם משהו לא נכון, אל תחתום ותאמר לעורך הדין.',
      fields: [
        { k: 'name', hidden: true },
        { k: 'c_date', auto: 'date', signed: true, x0: 443, x1: 527, y: 331, s: 11, f: 'r' },
        { k: 'l_date1', auto: 'date', signed: true, x0: 194, x1: 273, y: 413.5, s: 11, f: 'r' },
      ],
      sigs: [{ cx: 162, y: 333, w: 100, h: 36 }],
      stamps: [{ cx: 162, y: 498, w: 68 }],
    },
  };
  root.SIGN_TEMPLATES = T;
  if (typeof module !== 'undefined') module.exports = T;
})(typeof window !== 'undefined' ? window : globalThis);

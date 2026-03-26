const vocabData = [
  {
    "title": "﻿TÌNH HUỐNG 1: NHẬP CẢNH SÂN BAY (공항 입국)",
    "items": [
      {
        "stt": "1",
        "kr": "안녕하세요.",
        "vn": "Xin chào."
      },
      {
        "stt": "2",
        "kr": "여권을 보여 주세요.",
        "vn": "Vui lòng cho tôi xem hộ chiếu."
      },
      {
        "stt": "3",
        "kr": "여권 여기 있습니다.",
        "vn": "Đây là hộ chiếu của tôi."
      },
      {
        "stt": "4",
        "kr": "어디에서 오셨습니까?",
        "vn": "Bạn đến từ đâu?"
      },
      {
        "stt": "5",
        "kr": "베트남에서 왔습니다.",
        "vn": "Tôi đến từ Việt Nam."
      },
      {
        "stt": "6",
        "kr": "방문 목적이 무엇입니까?",
        "vn": "Mục đích chuyến đi của bạn là gì?"
      },
      {
        "stt": "7",
        "kr": "관광하러 왔습니다.",
        "vn": "Tôi đến để du lịch."
      },
      {
        "stt": "8",
        "kr": "출장으로 왔습니다.",
        "vn": "Tôi đến công tác."
      },
      {
        "stt": "9",
        "kr": "얼마 동안 머무를 예정입니까?",
        "vn": "Bạn dự định ở bao lâu?"
      },
      {
        "stt": "10",
        "kr": "일주일 동안 머무를 예정입니다.",
        "vn": "Tôi dự định ở một tuần."
      },
      {
        "stt": "11",
        "kr": "어디에서 머무르십니까?",
        "vn": "Bạn sẽ ở đâu?"
      },
      {
        "stt": "12",
        "kr": "호텔에 머무를 예정입니다.",
        "vn": "Tôi sẽ ở khách sạn."
      },
      {
        "stt": "13",
        "kr": "호텔 예약을 했습니까?",
        "vn": "Bạn đã đặt khách sạn chưa?"
      },
      {
        "stt": "14",
        "kr": "네, 예약했습니다.",
        "vn": "Vâng, tôi đã đặt rồi."
      },
      {
        "stt": "15",
        "kr": "예약 확인서를 보여 주세요.",
        "vn": "Vui lòng cho xem xác nhận đặt phòng."
      },
      {
        "stt": "16",
        "kr": "여기 있습니다.",
        "vn": "Đây ạ."
      },
      {
        "stt": "17",
        "kr": "왕복 항공권이 있습니까?",
        "vn": "Bạn có vé khứ hồi không?"
      },
      {
        "stt": "18",
        "kr": "네, 있습니다.",
        "vn": "Vâng, tôi có."
      },
      {
        "stt": "19",
        "kr": "언제 출국할 예정입니까?",
        "vn": "Bạn dự định rời đi khi nào?"
      },
      {
        "stt": "20",
        "kr": "일주일 후에 출국합니다.",
        "vn": "Tôi sẽ rời đi sau một tuần."
      },
      {
        "stt": "21",
        "kr": "짐이 몇 개입니까?",
        "vn": "Bạn có mấy kiện hành lý?"
      },
      {
        "stt": "22",
        "kr": "두 개 있습니다.",
        "vn": "Tôi có hai kiện."
      },
      {
        "stt": "23",
        "kr": "위탁 수하물이 있습니까?",
        "vn": "Bạn có hành lý ký gửi không?"
      },
      {
        "stt": "24",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "25",
        "kr": "기내 수하물만 있습니다.",
        "vn": "Tôi chỉ có hành lý xách tay."
      },
      {
        "stt": "26",
        "kr": "이 가방 안에 무엇이 있습니까?",
        "vn": "Trong túi này có gì?"
      },
      {
        "stt": "27",
        "kr": "옷과 개인 물건입니다.",
        "vn": "Quần áo và đồ cá nhân."
      },
      {
        "stt": "28",
        "kr": "음식물이 있습니까?",
        "vn": "Bạn có mang đồ ăn không?"
      },
      {
        "stt": "29",
        "kr": "아니요, 없습니다.",
        "vn": "Không, tôi không có."
      },
      {
        "stt": "30",
        "kr": "신고할 물건이 있습니까?",
        "vn": "Bạn có đồ cần khai báo không?"
      },
      {
        "stt": "31",
        "kr": "없습니다.",
        "vn": "Không có."
      },
      {
        "stt": "32",
        "kr": "이 서류를 작성해 주세요.",
        "vn": "Vui lòng điền vào giấy này."
      },
      {
        "stt": "33",
        "kr": "어디에 서명하면 됩니까?",
        "vn": "Tôi ký ở đâu?"
      },
      {
        "stt": "34",
        "kr": "여기에 서명해 주세요.",
        "vn": "Vui lòng ký ở đây."
      },
      {
        "stt": "35",
        "kr": "지문을 등록해 주세요.",
        "vn": "Vui lòng lấy dấu vân tay."
      },
      {
        "stt": "36",
        "kr": "카메라를 보세요.",
        "vn": "Hãy nhìn vào camera."
      },
      {
        "stt": "37",
        "kr": "사진을 찍겠습니다.",
        "vn": "Tôi sẽ chụp ảnh."
      },
      {
        "stt": "38",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "39",
        "kr": "잠시만 기다려 주세요.",
        "vn": "Vui lòng chờ một chút."
      },
      {
        "stt": "40",
        "kr": "문제가 없습니다.",
        "vn": "Không có vấn đề gì."
      },
      {
        "stt": "41",
        "kr": "한국에 처음 오셨습니까?",
        "vn": "Bạn đến Hàn Quốc lần đầu phải không?"
      },
      {
        "stt": "42",
        "kr": "네, 처음입니다.",
        "vn": "Vâng, lần đầu."
      },
      {
        "stt": "43",
        "kr": "아니요, 두 번째입니다.",
        "vn": "Không, đây là lần thứ hai."
      },
      {
        "stt": "44",
        "kr": "한국어를 할 수 있습니까?",
        "vn": "Bạn có thể nói tiếng Hàn không?"
      },
      {
        "stt": "45",
        "kr": "조금 할 수 있습니다.",
        "vn": "Tôi nói được một chút."
      },
      {
        "stt": "46",
        "kr": "영어 할 수 있습니까?",
        "vn": "Bạn có thể nói tiếng Anh không?"
      },
      {
        "stt": "47",
        "kr": "조금 할 수 있습니다.",
        "vn": "Tôi nói được một chút."
      },
      {
        "stt": "48",
        "kr": "여행 일정이 있습니까?",
        "vn": "Bạn có lịch trình du lịch không?"
      },
      {
        "stt": "49",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "50",
        "kr": "보여 주세요.",
        "vn": "Vui lòng cho tôi xem."
      },
      {
        "stt": "51",
        "kr": "한국에서 누구를 만날 예정입니까?",
        "vn": "Bạn sẽ gặp ai ở Hàn Quốc?"
      },
      {
        "stt": "52",
        "kr": "친구를 만날 예정입니다.",
        "vn": "Tôi sẽ gặp bạn."
      },
      {
        "stt": "53",
        "kr": "혼자 여행하십니까?",
        "vn": "Bạn đi du lịch một mình à?"
      },
      {
        "stt": "54",
        "kr": "네, 혼자입니다.",
        "vn": "Vâng, tôi đi một mình."
      },
      {
        "stt": "55",
        "kr": "일행이 있습니다.",
        "vn": "Tôi có người đi cùng."
      },
      {
        "stt": "56",
        "kr": "몇 명입니까?",
        "vn": "Mấy người?"
      },
      {
        "stt": "57",
        "kr": "세 명입니다.",
        "vn": "Ba người."
      },
      {
        "stt": "58",
        "kr": "그분들은 어디에 있습니까?",
        "vn": "Họ đang ở đâu?"
      },
      {
        "stt": "59",
        "kr": "뒤에 있습니다.",
        "vn": "Họ ở phía sau."
      },
      {
        "stt": "60",
        "kr": "같이 왔습니다.",
        "vn": "Chúng tôi đến cùng nhau."
      },
      {
        "stt": "61",
        "kr": "짐을 검사하겠습니다.",
        "vn": "Tôi sẽ kiểm tra hành lý."
      },
      {
        "stt": "62",
        "kr": "가방을 열어 주세요.",
        "vn": "Vui lòng mở túi."
      },
      {
        "stt": "63",
        "kr": "네, 알겠습니다.",
        "vn": "Vâng, tôi hiểu rồi."
      },
      {
        "stt": "64",
        "kr": "문제가 없습니다.",
        "vn": "Không có vấn đề gì."
      },
      {
        "stt": "65",
        "kr": "이 물건은 무엇입니까?",
        "vn": "Đây là đồ gì?"
      },
      {
        "stt": "66",
        "kr": "선물입니다.",
        "vn": "Đó là quà."
      },
      {
        "stt": "67",
        "kr": "누구에게 줄 선물입니까?",
        "vn": "Quà tặng cho ai?"
      },
      {
        "stt": "68",
        "kr": "친구에게 줄 선물입니다.",
        "vn": "Quà tặng cho bạn."
      },
      {
        "stt": "69",
        "kr": "가격이 얼마입니까?",
        "vn": "Giá bao nhiêu?"
      },
      {
        "stt": "70",
        "kr": "약 20달러입니다.",
        "vn": "Khoảng 20 đô la."
      },
      {
        "stt": "71",
        "kr": "면세 한도를 알고 있습니까?",
        "vn": "Bạn có biết mức miễn thuế không?"
      },
      {
        "stt": "72",
        "kr": "네, 알고 있습니다.",
        "vn": "Vâng, tôi biết."
      },
      {
        "stt": "73",
        "kr": "문제가 없습니다.",
        "vn": "Không có vấn đề gì."
      },
      {
        "stt": "74",
        "kr": "입국 심사가 끝났습니다.",
        "vn": "Thủ tục nhập cảnh đã xong."
      },
      {
        "stt": "75",
        "kr": "한국에 오신 것을 환영합니다.",
        "vn": "Chào mừng bạn đến Hàn Quốc."
      },
      {
        "stt": "76",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "77",
        "kr": "짐 찾는 곳은 어디입니까?",
        "vn": "Nơi nhận hành lý ở đâu?"
      },
      {
        "stt": "78",
        "kr": "저쪽입니다.",
        "vn": "Ở phía kia."
      },
      {
        "stt": "79",
        "kr": "안내 표지판을 따라가세요.",
        "vn": "Hãy đi theo biển chỉ dẫn."
      },
      {
        "stt": "80",
        "kr": "도와주셔서 감사합니다.",
        "vn": "Cảm ơn vì đã giúp đỡ."
      },
      {
        "stt": "81",
        "kr": "좋은 여행 되세요.",
        "vn": "Chúc chuyến đi tốt đẹp."
      },
      {
        "stt": "82",
        "kr": "즐거운 여행 되세요.",
        "vn": "Chúc bạn có chuyến du lịch vui vẻ."
      },
      {
        "stt": "83",
        "kr": "문제가 생기면 직원에게 문의하세요.",
        "vn": "Nếu có vấn đề hãy hỏi nhân viên."
      },
      {
        "stt": "84",
        "kr": "안내 데스크가 어디입니까?",
        "vn": "Quầy thông tin ở đâu?"
      },
      {
        "stt": "85",
        "kr": "저 앞에 있습니다.",
        "vn": "Ở phía trước."
      },
      {
        "stt": "86",
        "kr": "화장실이 어디입니까?",
        "vn": "Nhà vệ sinh ở đâu?"
      },
      {
        "stt": "87",
        "kr": "왼쪽에 있습니다.",
        "vn": "Ở bên trái."
      },
      {
        "stt": "88",
        "kr": "환전소가 어디입니까?",
        "vn": "Quầy đổi tiền ở đâu?"
      },
      {
        "stt": "89",
        "kr": "오른쪽에 있습니다.",
        "vn": "Ở bên phải."
      },
      {
        "stt": "90",
        "kr": "출구는 어디입니까?",
        "vn": "Lối ra ở đâu?"
      },
      {
        "stt": "91",
        "kr": "저기입니다.",
        "vn": "Ở đằng kia."
      },
      {
        "stt": "92",
        "kr": "택시는 어디에서 탑니까?",
        "vn": "Bắt taxi ở đâu?"
      },
      {
        "stt": "93",
        "kr": "버스 정류장은 어디입니까?",
        "vn": "Trạm xe buýt ở đâu?"
      },
      {
        "stt": "94",
        "kr": "지하철역이 어디입니까?",
        "vn": "Ga tàu điện ngầm ở đâu?"
      },
      {
        "stt": "95",
        "kr": "도와주셔서 감사합니다.",
        "vn": "Cảm ơn vì đã giúp đỡ."
      },
      {
        "stt": "96",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc bạn một ngày tốt lành."
      },
      {
        "stt": "97",
        "kr": "안녕히 가세요.",
        "vn": "Tạm biệt."
      },
      {
        "stt": "98",
        "kr": "안녕히 계세요.",
        "vn": "Tạm biệt."
      },
      {
        "stt": "99",
        "kr": "다시 오겠습니다.",
        "vn": "Tôi sẽ quay lại."
      },
      {
        "stt": "100",
        "kr": "한국 여행이 기대됩니다.",
        "vn": "Tôi rất mong chờ chuyến du lịch Hàn Quốc."
      }
    ]
  },
  {
    "title": "TÌNH HUỐNG 2: NHẬN HÀNH LÝ Ở SÂN BAY (공항에서 수하물 찾기)",
    "items": [
      {
        "stt": "1",
        "kr": "수하물 찾는 곳이 어디입니까?",
        "vn": "Nơi nhận hành lý ở đâu?"
      },
      {
        "stt": "2",
        "kr": "수하물 찾는 곳은 저쪽입니다.",
        "vn": "Nơi nhận hành lý ở phía kia."
      },
      {
        "stt": "3",
        "kr": "짐 찾는 곳은 어디예요?",
        "vn": "Khu lấy hành lý ở đâu?"
      },
      {
        "stt": "4",
        "kr": "안내 표지판을 따라가세요.",
        "vn": "Hãy đi theo biển chỉ dẫn."
      },
      {
        "stt": "5",
        "kr": "몇 번 수하물 벨트입니까?",
        "vn": "Là băng chuyền hành lý số mấy?"
      },
      {
        "stt": "6",
        "kr": "3번 벨트입니다.",
        "vn": "Là băng chuyền số 3."
      },
      {
        "stt": "7",
        "kr": "제 짐이 아직 안 나왔어요.",
        "vn": "Hành lý của tôi vẫn chưa ra."
      },
      {
        "stt": "8",
        "kr": "조금만 기다려 주세요.",
        "vn": "Vui lòng chờ một chút."
      },
      {
        "stt": "9",
        "kr": "짐이 곧 나올 겁니다.",
        "vn": "Hành lý sẽ ra sớm thôi."
      },
      {
        "stt": "10",
        "kr": "이 가방이 제 가방입니다.",
        "vn": "Chiếc túi này là của tôi."
      },
      {
        "stt": "11",
        "kr": "가방에 이름표가 있습니까?",
        "vn": "Trên túi có thẻ tên không?"
      },
      {
        "stt": "12",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "13",
        "kr": "제 가방을 찾고 있어요.",
        "vn": "Tôi đang tìm hành lý của mình."
      },
      {
        "stt": "14",
        "kr": "어떤 가방입니까?",
        "vn": "Đó là túi như thế nào?"
      },
      {
        "stt": "15",
        "kr": "검은색 큰 가방입니다.",
        "vn": "Đó là vali lớn màu đen."
      },
      {
        "stt": "16",
        "kr": "이 가방이 맞습니까?",
        "vn": "Có phải túi này không?"
      },
      {
        "stt": "17",
        "kr": "네, 맞습니다.",
        "vn": "Vâng, đúng rồi."
      },
      {
        "stt": "18",
        "kr": "아니요, 제 것이 아닙니다.",
        "vn": "Không, không phải của tôi."
      },
      {
        "stt": "19",
        "kr": "짐을 직접 찾으세요.",
        "vn": "Hãy tự lấy hành lý."
      },
      {
        "stt": "20",
        "kr": "짐을 찾았습니다.",
        "vn": "Tôi đã tìm thấy hành lý."
      },
      {
        "stt": "21",
        "kr": "짐이 너무 무겁습니다.",
        "vn": "Hành lý rất nặng."
      },
      {
        "stt": "22",
        "kr": "카트를 사용할 수 있습니까?",
        "vn": "Tôi có thể dùng xe đẩy không?"
      },
      {
        "stt": "23",
        "kr": "네, 저기 있습니다.",
        "vn": "Vâng, ở đằng kia."
      },
      {
        "stt": "24",
        "kr": "카트를 하나 가져가세요.",
        "vn": "Hãy lấy một xe đẩy."
      },
      {
        "stt": "25",
        "kr": "카트 사용은 무료입니다.",
        "vn": "Xe đẩy được sử dụng miễn phí."
      },
      {
        "stt": "26",
        "kr": "짐이 아직 안 나왔습니다.",
        "vn": "Hành lý vẫn chưa ra."
      },
      {
        "stt": "27",
        "kr": "조금 더 기다려 주세요.",
        "vn": "Vui lòng chờ thêm một chút."
      },
      {
        "stt": "28",
        "kr": "비행기 편명이 무엇입니까?",
        "vn": "Số hiệu chuyến bay là gì?"
      },
      {
        "stt": "29",
        "kr": "KE123편입니다.",
        "vn": "Chuyến bay KE123."
      },
      {
        "stt": "30",
        "kr": "수하물이 곧 도착합니다.",
        "vn": "Hành lý sắp tới."
      },
      {
        "stt": "31",
        "kr": "이 벨트에서 짐을 찾으세요.",
        "vn": "Hãy lấy hành lý ở băng chuyền này."
      },
      {
        "stt": "32",
        "kr": "가방을 확인해 주세요.",
        "vn": "Hãy kiểm tra vali."
      },
      {
        "stt": "33",
        "kr": "제 짐이 보이지 않습니다.",
        "vn": "Tôi không thấy hành lý của mình."
      },
      {
        "stt": "34",
        "kr": "분실 신고를 하셔야 합니다.",
        "vn": "Bạn cần báo mất hành lý."
      },
      {
        "stt": "35",
        "kr": "분실 신고는 어디에서 합니까?",
        "vn": "Tôi báo mất ở đâu?"
      },
      {
        "stt": "36",
        "kr": "저기 안내 데스크에서 하세요.",
        "vn": "Hãy làm ở quầy thông tin kia."
      },
      {
        "stt": "37",
        "kr": "짐이 사라졌습니다.",
        "vn": "Hành lý của tôi bị mất."
      },
      {
        "stt": "38",
        "kr": "짐이 잘못 나온 것 같습니다.",
        "vn": "Có vẻ hành lý bị nhầm."
      },
      {
        "stt": "39",
        "kr": "이 가방은 제 것이 아닙니다.",
        "vn": "Chiếc vali này không phải của tôi."
      },
      {
        "stt": "40",
        "kr": "직원이 도와드리겠습니다.",
        "vn": "Nhân viên sẽ giúp bạn."
      },
      {
        "stt": "41",
        "kr": "수하물 태그가 있습니까?",
        "vn": "Bạn có thẻ hành lý không?"
      },
      {
        "stt": "42",
        "kr": "네, 여기 있습니다.",
        "vn": "Vâng, đây ạ."
      },
      {
        "stt": "43",
        "kr": "태그 번호를 확인하겠습니다.",
        "vn": "Tôi sẽ kiểm tra số thẻ."
      },
      {
        "stt": "44",
        "kr": "잠시만 기다려 주세요.",
        "vn": "Vui lòng chờ một chút."
      },
      {
        "stt": "45",
        "kr": "시스템을 확인하겠습니다.",
        "vn": "Tôi sẽ kiểm tra hệ thống."
      },
      {
        "stt": "46",
        "kr": "짐이 아직 공항에 도착하지 않았습니다.",
        "vn": "Hành lý vẫn chưa tới sân bay."
      },
      {
        "stt": "47",
        "kr": "다음 비행기로 올 수도 있습니다.",
        "vn": "Có thể đến bằng chuyến bay sau."
      },
      {
        "stt": "48",
        "kr": "호텔 주소를 알려 주세요.",
        "vn": "Vui lòng cho biết địa chỉ khách sạn."
      },
      {
        "stt": "49",
        "kr": "짐을 호텔로 보내 드리겠습니다.",
        "vn": "Chúng tôi sẽ gửi hành lý đến khách sạn."
      },
      {
        "stt": "50",
        "kr": "연락처를 남겨 주세요.",
        "vn": "Vui lòng để lại số liên lạc."
      },
      {
        "stt": "51",
        "kr": "언제 받을 수 있습니까?",
        "vn": "Khi nào tôi có thể nhận được?"
      },
      {
        "stt": "52",
        "kr": "오늘 안에 받을 수 있습니다.",
        "vn": "Bạn có thể nhận trong hôm nay."
      },
      {
        "stt": "53",
        "kr": "내일 받을 수도 있습니다.",
        "vn": "Có thể nhận vào ngày mai."
      },
      {
        "stt": "54",
        "kr": "죄송합니다.",
        "vn": "Chúng tôi xin lỗi."
      },
      {
        "stt": "55",
        "kr": "불편을 드려 죄송합니다.",
        "vn": "Xin lỗi vì sự bất tiện này."
      },
      {
        "stt": "56",
        "kr": "문제를 해결해 드리겠습니다.",
        "vn": "Chúng tôi sẽ giải quyết vấn đề."
      },
      {
        "stt": "57",
        "kr": "짐을 다시 확인해 주세요.",
        "vn": "Hãy kiểm tra lại hành lý."
      },
      {
        "stt": "58",
        "kr": "벨트가 멈췄습니다.",
        "vn": "Băng chuyền đã dừng."
      },
      {
        "stt": "59",
        "kr": "다음 벨트로 이동하세요.",
        "vn": "Hãy chuyển sang băng chuyền khác."
      },
      {
        "stt": "60",
        "kr": "짐이 거의 다 나왔습니다.",
        "vn": "Hành lý gần ra hết rồi."
      },
      {
        "stt": "61",
        "kr": "마지막 가방입니다.",
        "vn": "Đây là vali cuối cùng."
      },
      {
        "stt": "62",
        "kr": "짐을 다 찾으셨습니까?",
        "vn": "Bạn đã lấy đủ hành lý chưa?"
      },
      {
        "stt": "63",
        "kr": "네, 다 찾았습니다.",
        "vn": "Vâng, tôi đã lấy đủ."
      },
      {
        "stt": "64",
        "kr": "짐이 하나 부족합니다.",
        "vn": "Tôi thiếu một kiện hành lý."
      },
      {
        "stt": "65",
        "kr": "몇 개의 짐이 있습니까?",
        "vn": "Bạn có mấy kiện hành lý?"
      },
      {
        "stt": "66",
        "kr": "세 개 있습니다.",
        "vn": "Tôi có ba kiện."
      },
      {
        "stt": "67",
        "kr": "지금 두 개만 찾았습니다.",
        "vn": "Tôi mới lấy được hai kiện."
      },
      {
        "stt": "68",
        "kr": "하나가 아직 안 나왔습니다.",
        "vn": "Một kiện vẫn chưa ra."
      },
      {
        "stt": "69",
        "kr": "조금 더 기다려 보세요.",
        "vn": "Hãy chờ thêm một chút."
      },
      {
        "stt": "70",
        "kr": "곧 나올 것입니다.",
        "vn": "Sẽ ra ngay thôi."
      },
      {
        "stt": "71",
        "kr": "짐이 파손되었습니다.",
        "vn": "Hành lý bị hỏng."
      },
      {
        "stt": "72",
        "kr": "가방이 깨졌습니다.",
        "vn": "Vali bị vỡ."
      },
      {
        "stt": "73",
        "kr": "이 문제를 신고하고 싶습니다.",
        "vn": "Tôi muốn báo vấn đề này."
      },
      {
        "stt": "74",
        "kr": "파손 신고서를 작성하세요.",
        "vn": "Hãy điền đơn báo hỏng."
      },
      {
        "stt": "75",
        "kr": "사진을 찍겠습니다.",
        "vn": "Tôi sẽ chụp ảnh."
      },
      {
        "stt": "76",
        "kr": "보상 절차를 안내해 드리겠습니다.",
        "vn": "Chúng tôi sẽ hướng dẫn thủ tục bồi thường."
      },
      {
        "stt": "77",
        "kr": "짐을 확인해 주세요.",
        "vn": "Hãy kiểm tra hành lý."
      },
      {
        "stt": "78",
        "kr": "문제가 없습니다.",
        "vn": "Không có vấn đề gì."
      },
      {
        "stt": "79",
        "kr": "모든 짐을 찾았습니다.",
        "vn": "Tôi đã lấy hết hành lý."
      },
      {
        "stt": "80",
        "kr": "이제 공항을 나가겠습니다.",
        "vn": "Bây giờ tôi sẽ rời sân bay."
      },
      {
        "stt": "81",
        "kr": "출구가 어디입니까?",
        "vn": "Lối ra ở đâu?"
      },
      {
        "stt": "82",
        "kr": "저쪽입니다.",
        "vn": "Ở phía kia."
      },
      {
        "stt": "83",
        "kr": "세관 검사가 있습니다.",
        "vn": "Có kiểm tra hải quan."
      },
      {
        "stt": "84",
        "kr": "세관으로 가세요.",
        "vn": "Hãy đi đến hải quan."
      },
      {
        "stt": "85",
        "kr": "신고할 물건이 있습니까?",
        "vn": "Bạn có đồ cần khai báo không?"
      },
      {
        "stt": "86",
        "kr": "없습니다.",
        "vn": "Không có."
      },
      {
        "stt": "87",
        "kr": "짐 검사를 하겠습니다.",
        "vn": "Chúng tôi sẽ kiểm tra hành lý."
      },
      {
        "stt": "88",
        "kr": "가방을 열어 주세요.",
        "vn": "Vui lòng mở vali."
      },
      {
        "stt": "89",
        "kr": "검사가 끝났습니다.",
        "vn": "Kiểm tra xong rồi."
      },
      {
        "stt": "90",
        "kr": "통과하셔도 됩니다.",
        "vn": "Bạn có thể đi qua."
      },
      {
        "stt": "91",
        "kr": "도와주셔서 감사합니다.",
        "vn": "Cảm ơn vì đã giúp đỡ."
      },
      {
        "stt": "92",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc bạn một ngày tốt lành."
      },
      {
        "stt": "93",
        "kr": "좋은 여행 되세요.",
        "vn": "Chúc chuyến đi vui vẻ."
      },
      {
        "stt": "94",
        "kr": "환영합니다.",
        "vn": "Chào mừng bạn."
      },
      {
        "stt": "95",
        "kr": "문제가 생기면 문의하세요.",
        "vn": "Nếu có vấn đề hãy hỏi."
      },
      {
        "stt": "96",
        "kr": "안내 데스크에 가세요.",
        "vn": "Hãy đến quầy thông tin."
      },
      {
        "stt": "97",
        "kr": "직원이 도와줄 것입니다.",
        "vn": "Nhân viên sẽ giúp bạn."
      },
      {
        "stt": "98",
        "kr": "이쪽으로 가세요.",
        "vn": "Hãy đi lối này."
      },
      {
        "stt": "99",
        "kr": "출구가 바로 앞입니다.",
        "vn": "Lối ra ở ngay phía trước."
      },
      {
        "stt": "100",
        "kr": "즐거운 여행 되세요.",
        "vn": "Chúc bạn có chuyến du lịch vui vẻ."
      }
    ]
  },
  {
    "title": "Tình huống 3: Đổi tiền – Mua SIM ở sân bay (공항에서 환전 및 유심 구매)",
    "items": [
      {
        "stt": "1",
        "kr": "환전소가 어디입니까?",
        "vn": "Quầy đổi tiền ở đâu?"
      },
      {
        "stt": "2",
        "kr": "저쪽에 있습니다.",
        "vn": "Ở phía kia."
      },
      {
        "stt": "3",
        "kr": "환전을 하고 싶습니다.",
        "vn": "Tôi muốn đổi tiền."
      },
      {
        "stt": "4",
        "kr": "어떤 돈을 환전하시겠습니까?",
        "vn": "Bạn muốn đổi loại tiền nào?"
      },
      {
        "stt": "5",
        "kr": "베트남 돈을 원화로 바꾸고 싶습니다.",
        "vn": "Tôi muốn đổi tiền Việt sang won."
      },
      {
        "stt": "6",
        "kr": "얼마를 환전하시겠습니까?",
        "vn": "Bạn muốn đổi bao nhiêu tiền?"
      },
      {
        "stt": "7",
        "kr": "100달러를 환전하고 싶습니다.",
        "vn": "Tôi muốn đổi 100 đô la."
      },
      {
        "stt": "8",
        "kr": "여권을 보여 주세요.",
        "vn": "Vui lòng cho xem hộ chiếu."
      },
      {
        "stt": "9",
        "kr": "여기 있습니다.",
        "vn": "Đây ạ."
      },
      {
        "stt": "10",
        "kr": "환율은 얼마입니까?",
        "vn": "Tỷ giá là bao nhiêu?"
      },
      {
        "stt": "11",
        "kr": "오늘 환율은 이렇습니다.",
        "vn": "Tỷ giá hôm nay là như thế này."
      },
      {
        "stt": "12",
        "kr": "수수료가 있습니까?",
        "vn": "Có phí không?"
      },
      {
        "stt": "13",
        "kr": "네, 수수료가 있습니다.",
        "vn": "Vâng, có phí."
      },
      {
        "stt": "14",
        "kr": "수수료는 얼마입니까?",
        "vn": "Phí là bao nhiêu?"
      },
      {
        "stt": "15",
        "kr": "5%입니다.",
        "vn": "Là 5%."
      },
      {
        "stt": "16",
        "kr": "괜찮습니다.",
        "vn": "Không sao."
      },
      {
        "stt": "17",
        "kr": "환전을 진행하겠습니다.",
        "vn": "Chúng tôi sẽ tiến hành đổi tiền."
      },
      {
        "stt": "18",
        "kr": "잠시만 기다려 주세요.",
        "vn": "Vui lòng chờ một chút."
      },
      {
        "stt": "19",
        "kr": "여기 있습니다.",
        "vn": "Đây là tiền của bạn."
      },
      {
        "stt": "20",
        "kr": "확인해 주세요.",
        "vn": "Vui lòng kiểm tra."
      },
      {
        "stt": "21",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "22",
        "kr": "영수증을 드리겠습니다.",
        "vn": "Chúng tôi sẽ đưa biên lai."
      },
      {
        "stt": "23",
        "kr": "영수증을 주세요.",
        "vn": "Cho tôi biên lai."
      },
      {
        "stt": "24",
        "kr": "현금으로 드리겠습니다.",
        "vn": "Chúng tôi sẽ đưa tiền mặt."
      },
      {
        "stt": "25",
        "kr": "카드로 결제할 수 있습니까?",
        "vn": "Có thể thanh toán bằng thẻ không?"
      },
      {
        "stt": "26",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, có thể."
      },
      {
        "stt": "27",
        "kr": "환전이 끝났습니다.",
        "vn": "Việc đổi tiền đã xong."
      },
      {
        "stt": "28",
        "kr": "도와주셔서 감사합니다.",
        "vn": "Cảm ơn vì đã giúp."
      },
      {
        "stt": "29",
        "kr": "다른 도움이 필요하십니까?",
        "vn": "Bạn có cần giúp gì khác không?"
      },
      {
        "stt": "30",
        "kr": "유심을 사고 싶습니다.",
        "vn": "Tôi muốn mua SIM."
      },
      {
        "stt": "31",
        "kr": "유심 판매점이 어디입니까?",
        "vn": "Cửa hàng bán SIM ở đâu?"
      },
      {
        "stt": "32",
        "kr": "저쪽에 있습니다.",
        "vn": "Ở phía kia."
      },
      {
        "stt": "33",
        "kr": "유심을 하나 사고 싶습니다.",
        "vn": "Tôi muốn mua một SIM."
      },
      {
        "stt": "34",
        "kr": "며칠 동안 사용하십니까?",
        "vn": "Bạn sử dụng trong bao nhiêu ngày?"
      },
      {
        "stt": "35",
        "kr": "일주일 동안 사용할 예정입니다.",
        "vn": "Tôi sẽ dùng trong một tuần."
      },
      {
        "stt": "36",
        "kr": "여행용 유심이 있습니다.",
        "vn": "Có SIM du lịch."
      },
      {
        "stt": "37",
        "kr": "가격이 얼마입니까?",
        "vn": "Giá bao nhiêu?"
      },
      {
        "stt": "38",
        "kr": "20달러입니다.",
        "vn": "Là 20 đô la."
      },
      {
        "stt": "39",
        "kr": "데이터가 포함되어 있습니까?",
        "vn": "Có bao gồm dữ liệu không?"
      },
      {
        "stt": "40",
        "kr": "네, 데이터가 포함되어 있습니다.",
        "vn": "Vâng, có dữ liệu."
      },
      {
        "stt": "41",
        "kr": "몇 기가입니까?",
        "vn": "Bao nhiêu GB?"
      },
      {
        "stt": "42",
        "kr": "10기가입니다.",
        "vn": "10 GB."
      },
      {
        "stt": "43",
        "kr": "통화도 가능합니까?",
        "vn": "Có thể gọi điện không?"
      },
      {
        "stt": "44",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, có thể."
      },
      {
        "stt": "45",
        "kr": "유심을 설치해 주세요.",
        "vn": "Vui lòng lắp SIM giúp tôi."
      },
      {
        "stt": "46",
        "kr": "휴대폰을 보여 주세요.",
        "vn": "Vui lòng cho xem điện thoại."
      },
      {
        "stt": "47",
        "kr": "여기 있습니다.",
        "vn": "Đây ạ."
      },
      {
        "stt": "48",
        "kr": "잠시만 기다려 주세요.",
        "vn": "Vui lòng chờ một chút."
      },
      {
        "stt": "49",
        "kr": "유심을 설치하겠습니다.",
        "vn": "Tôi sẽ lắp SIM."
      },
      {
        "stt": "50",
        "kr": "설치가 끝났습니다.",
        "vn": "Đã lắp xong."
      },
      {
        "stt": "51",
        "kr": "인터넷이 잘 됩니다.",
        "vn": "Internet hoạt động tốt."
      },
      {
        "stt": "52",
        "kr": "테스트해 보세요.",
        "vn": "Hãy thử kiểm tra."
      },
      {
        "stt": "53",
        "kr": "잘 됩니다.",
        "vn": "Hoạt động tốt."
      },
      {
        "stt": "54",
        "kr": "문제가 있으면 다시 오세요.",
        "vn": "Nếu có vấn đề hãy quay lại."
      },
      {
        "stt": "55",
        "kr": "와이파이도 사용할 수 있습니까?",
        "vn": "Có thể dùng Wi-Fi không?"
      },
      {
        "stt": "56",
        "kr": "네, 사용할 수 있습니다.",
        "vn": "Vâng, có thể."
      },
      {
        "stt": "57",
        "kr": "와이파이 비밀번호는 무엇입니까?",
        "vn": "Mật khẩu Wi-Fi là gì?"
      },
      {
        "stt": "58",
        "kr": "여기 적혀 있습니다.",
        "vn": "Được viết ở đây."
      },
      {
        "stt": "59",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "60",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc bạn một ngày tốt lành."
      },
      {
        "stt": "61",
        "kr": "충전도 할 수 있습니까?",
        "vn": "Có thể nạp tiền không?"
      },
      {
        "stt": "62",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, có thể."
      },
      {
        "stt": "63",
        "kr": "얼마를 충전하시겠습니까?",
        "vn": "Bạn muốn nạp bao nhiêu?"
      },
      {
        "stt": "64",
        "kr": "10달러 충전해 주세요.",
        "vn": "Hãy nạp 10 đô la."
      },
      {
        "stt": "65",
        "kr": "충전이 완료되었습니다.",
        "vn": "Đã nạp xong."
      },
      {
        "stt": "66",
        "kr": "데이터를 더 살 수 있습니까?",
        "vn": "Có thể mua thêm dữ liệu không?"
      },
      {
        "stt": "67",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, có thể."
      },
      {
        "stt": "68",
        "kr": "추가 데이터 가격은 얼마입니까?",
        "vn": "Giá dữ liệu thêm là bao nhiêu?"
      },
      {
        "stt": "69",
        "kr": "5달러입니다.",
        "vn": "Là 5 đô la."
      },
      {
        "stt": "70",
        "kr": "구매하겠습니다.",
        "vn": "Tôi sẽ mua."
      },
      {
        "stt": "71",
        "kr": "결제는 어떻게 하시겠습니까?",
        "vn": "Bạn muốn thanh toán thế nào?"
      },
      {
        "stt": "72",
        "kr": "현금으로 하겠습니다.",
        "vn": "Tôi sẽ trả tiền mặt."
      },
      {
        "stt": "73",
        "kr": "카드로 하겠습니다.",
        "vn": "Tôi sẽ trả bằng thẻ."
      },
      {
        "stt": "74",
        "kr": "영수증을 드리겠습니다.",
        "vn": "Chúng tôi sẽ đưa biên lai."
      },
      {
        "stt": "75",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "76",
        "kr": "다른 도움이 필요하십니까?",
        "vn": "Bạn cần giúp gì khác không?"
      },
      {
        "stt": "77",
        "kr": "없습니다.",
        "vn": "Không."
      },
      {
        "stt": "78",
        "kr": "친절하게 도와주셔서 감사합니다.",
        "vn": "Cảm ơn vì đã giúp đỡ nhiệt tình."
      },
      {
        "stt": "79",
        "kr": "즐거운 여행 되세요.",
        "vn": "Chúc chuyến du lịch vui vẻ."
      },
      {
        "stt": "80",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "81",
        "kr": "공항 와이파이를 사용할 수 있습니까?",
        "vn": "Có thể dùng Wi-Fi sân bay không?"
      },
      {
        "stt": "82",
        "kr": "네, 무료입니다.",
        "vn": "Vâng, miễn phí."
      },
      {
        "stt": "83",
        "kr": "어디에서 연결합니까?",
        "vn": "Kết nối ở đâu?"
      },
      {
        "stt": "84",
        "kr": "설정에서 연결하세요.",
        "vn": "Hãy kết nối trong phần cài đặt."
      },
      {
        "stt": "85",
        "kr": "신호가 약합니다.",
        "vn": "Tín hiệu yếu."
      },
      {
        "stt": "86",
        "kr": "여기서는 잘 됩니다.",
        "vn": "Ở đây thì tốt."
      },
      {
        "stt": "87",
        "kr": "인터넷 속도가 빠릅니다.",
        "vn": "Tốc độ internet nhanh."
      },
      {
        "stt": "88",
        "kr": "지도를 사용할 수 있습니다.",
        "vn": "Có thể dùng bản đồ."
      },
      {
        "stt": "89",
        "kr": "메시지를 보낼 수 있습니다.",
        "vn": "Có thể gửi tin nhắn."
      },
      {
        "stt": "90",
        "kr": "전화도 가능합니다.",
        "vn": "Cũng có thể gọi điện."
      },
      {
        "stt": "91",
        "kr": "정말 편리합니다.",
        "vn": "Rất tiện lợi."
      },
      {
        "stt": "92",
        "kr": "여행에 도움이 됩니다.",
        "vn": "Rất hữu ích cho chuyến du lịch."
      },
      {
        "stt": "93",
        "kr": "문제가 생기면 문의하세요.",
        "vn": "Nếu có vấn đề hãy hỏi."
      },
      {
        "stt": "94",
        "kr": "직원이 도와드리겠습니다.",
        "vn": "Nhân viên sẽ giúp bạn."
      },
      {
        "stt": "95",
        "kr": "안내 데스크가 어디입니까?",
        "vn": "Quầy thông tin ở đâu?"
      },
      {
        "stt": "96",
        "kr": "저 앞에 있습니다.",
        "vn": "Ở phía trước."
      },
      {
        "stt": "97",
        "kr": "도와주셔서 감사합니다.",
        "vn": "Cảm ơn vì đã giúp đỡ."
      },
      {
        "stt": "98",
        "kr": "안녕히 가세요.",
        "vn": "Tạm biệt."
      },
      {
        "stt": "99",
        "kr": "좋은 여행 되세요.",
        "vn": "Chúc chuyến đi tốt đẹp."
      },
      {
        "stt": "100",
        "kr": "한국 여행을 즐기세요.",
        "vn": "Hãy tận hưởng chuyến du lịch Hàn Quốc."
      }
    ]
  },
  {
    "title": "Tình huống 4: Hỏi đường – Đi taxi (길 묻기 및 택시 이용)",
    "items": [
      {
        "stt": "1",
        "kr": "택시는 어디에서 탑니까?",
        "vn": "Bắt taxi ở đâu?"
      },
      {
        "stt": "2",
        "kr": "택시 정류장이 어디입니까?",
        "vn": "Trạm taxi ở đâu?"
      },
      {
        "stt": "3",
        "kr": "저쪽에 있습니다.",
        "vn": "Ở phía kia."
      },
      {
        "stt": "4",
        "kr": "공항 택시를 타고 싶습니다.",
        "vn": "Tôi muốn đi taxi sân bay."
      },
      {
        "stt": "5",
        "kr": "택시가 많습니까?",
        "vn": "Có nhiều taxi không?"
      },
      {
        "stt": "6",
        "kr": "네, 많습니다.",
        "vn": "Vâng, nhiều."
      },
      {
        "stt": "7",
        "kr": "지금 택시를 탈 수 있습니까?",
        "vn": "Bây giờ tôi có thể bắt taxi không?"
      },
      {
        "stt": "8",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, có thể."
      },
      {
        "stt": "9",
        "kr": "택시를 불러 주세요.",
        "vn": "Vui lòng gọi taxi giúp tôi."
      },
      {
        "stt": "10",
        "kr": "네, 알겠습니다.",
        "vn": "Vâng, tôi hiểu rồi."
      },
      {
        "stt": "11",
        "kr": "어디로 가십니까?",
        "vn": "Bạn đi đâu?"
      },
      {
        "stt": "12",
        "kr": "호텔로 가 주세요.",
        "vn": "Làm ơn đưa tôi đến khách sạn."
      },
      {
        "stt": "13",
        "kr": "이 주소로 가 주세요.",
        "vn": "Hãy đến địa chỉ này."
      },
      {
        "stt": "14",
        "kr": "지도를 보여 드리겠습니다.",
        "vn": "Tôi sẽ cho bạn xem bản đồ."
      },
      {
        "stt": "15",
        "kr": "여기입니다.",
        "vn": "Ở đây."
      },
      {
        "stt": "16",
        "kr": "얼마나 걸립니까?",
        "vn": "Mất bao lâu?"
      },
      {
        "stt": "17",
        "kr": "약 30분 걸립니다.",
        "vn": "Khoảng 30 phút."
      },
      {
        "stt": "18",
        "kr": "요금이 얼마입니까?",
        "vn": "Giá bao nhiêu?"
      },
      {
        "stt": "19",
        "kr": "약 20달러입니다.",
        "vn": "Khoảng 20 đô la."
      },
      {
        "stt": "20",
        "kr": "괜찮습니다.",
        "vn": "Được thôi."
      },
      {
        "stt": "21",
        "kr": "지금 출발해 주세요.",
        "vn": "Hãy khởi hành ngay bây giờ."
      },
      {
        "stt": "22",
        "kr": "짐을 트렁크에 넣어 주세요.",
        "vn": "Hãy để hành lý vào cốp xe."
      },
      {
        "stt": "23",
        "kr": "네, 알겠습니다.",
        "vn": "Vâng, tôi hiểu rồi."
      },
      {
        "stt": "24",
        "kr": "짐이 많습니다.",
        "vn": "Tôi có nhiều hành lý."
      },
      {
        "stt": "25",
        "kr": "문을 닫아 주세요.",
        "vn": "Hãy đóng cửa."
      },
      {
        "stt": "26",
        "kr": "에어컨을 켜 주세요.",
        "vn": "Hãy bật điều hòa."
      },
      {
        "stt": "27",
        "kr": "조금 춥습니다.",
        "vn": "Hơi lạnh."
      },
      {
        "stt": "28",
        "kr": "에어컨을 꺼 주세요.",
        "vn": "Hãy tắt điều hòa."
      },
      {
        "stt": "29",
        "kr": "음악을 줄여 주세요.",
        "vn": "Hãy giảm nhạc."
      },
      {
        "stt": "30",
        "kr": "조용히 가 주세요.",
        "vn": "Hãy đi yên tĩnh."
      },
      {
        "stt": "31",
        "kr": "이 길이 맞습니까?",
        "vn": "Đường này đúng không?"
      },
      {
        "stt": "32",
        "kr": "네, 맞습니다.",
        "vn": "Vâng, đúng."
      },
      {
        "stt": "33",
        "kr": "길이 막힙니다.",
        "vn": "Đường bị tắc."
      },
      {
        "stt": "34",
        "kr": "다른 길로 가겠습니다.",
        "vn": "Tôi sẽ đi đường khác."
      },
      {
        "stt": "35",
        "kr": "더 빠른 길이 있습니까?",
        "vn": "Có đường nhanh hơn không?"
      },
      {
        "stt": "36",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "37",
        "kr": "지도 앱을 사용합니다.",
        "vn": "Tôi dùng ứng dụng bản đồ."
      },
      {
        "stt": "38",
        "kr": "괜찮습니다.",
        "vn": "Không sao."
      },
      {
        "stt": "39",
        "kr": "여기에서 내려 주세요.",
        "vn": "Hãy dừng ở đây."
      },
      {
        "stt": "40",
        "kr": "조금 더 가 주세요.",
        "vn": "Đi thêm một chút nữa."
      },
      {
        "stt": "41",
        "kr": "왼쪽으로 가 주세요.",
        "vn": "Rẽ trái."
      },
      {
        "stt": "42",
        "kr": "오른쪽으로 가 주세요.",
        "vn": "Rẽ phải."
      },
      {
        "stt": "43",
        "kr": "직진해 주세요.",
        "vn": "Đi thẳng."
      },
      {
        "stt": "44",
        "kr": "신호등에서 멈춰 주세요.",
        "vn": "Dừng ở đèn giao thông."
      },
      {
        "stt": "45",
        "kr": "저 건물이 호텔입니다.",
        "vn": "Tòa nhà kia là khách sạn."
      },
      {
        "stt": "46",
        "kr": "거기에서 내려 주세요.",
        "vn": "Hãy dừng ở đó."
      },
      {
        "stt": "47",
        "kr": "도착했습니다.",
        "vn": "Chúng ta đã đến nơi."
      },
      {
        "stt": "48",
        "kr": "요금이 얼마입니까?",
        "vn": "Tiền là bao nhiêu?"
      },
      {
        "stt": "49",
        "kr": "25달러입니다.",
        "vn": "25 đô la."
      },
      {
        "stt": "50",
        "kr": "카드로 결제할 수 있습니까?",
        "vn": "Có thể thanh toán bằng thẻ không?"
      },
      {
        "stt": "51",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "52",
        "kr": "현금으로 내겠습니다.",
        "vn": "Tôi trả tiền mặt."
      },
      {
        "stt": "53",
        "kr": "거스름돈을 주세요.",
        "vn": "Cho tôi tiền thừa."
      },
      {
        "stt": "54",
        "kr": "여기 있습니다.",
        "vn": "Đây ạ."
      },
      {
        "stt": "55",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "56",
        "kr": "영수증을 주세요.",
        "vn": "Cho tôi biên lai."
      },
      {
        "stt": "57",
        "kr": "영수증 여기 있습니다.",
        "vn": "Đây là biên lai."
      },
      {
        "stt": "58",
        "kr": "친절해서 감사합니다.",
        "vn": "Cảm ơn vì bạn rất thân thiện."
      },
      {
        "stt": "59",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc bạn một ngày tốt lành."
      },
      {
        "stt": "60",
        "kr": "안녕히 가세요.",
        "vn": "Tạm biệt."
      },
      {
        "stt": "61",
        "kr": "길을 묻고 싶습니다.",
        "vn": "Tôi muốn hỏi đường."
      },
      {
        "stt": "62",
        "kr": "이곳이 어디입니까?",
        "vn": "Đây là đâu?"
      },
      {
        "stt": "63",
        "kr": "이 거리는 무엇입니까?",
        "vn": "Đây là đường gì?"
      },
      {
        "stt": "64",
        "kr": "이 호텔이 어디에 있습니까?",
        "vn": "Khách sạn này ở đâu?"
      },
      {
        "stt": "65",
        "kr": "저 건물입니다.",
        "vn": "Là tòa nhà kia."
      },
      {
        "stt": "66",
        "kr": "가까운 지하철역이 어디입니까?",
        "vn": "Ga tàu điện gần nhất ở đâu?"
      },
      {
        "stt": "67",
        "kr": "걸어서 5분입니다.",
        "vn": "Đi bộ 5 phút."
      },
      {
        "stt": "68",
        "kr": "버스 정류장은 어디입니까?",
        "vn": "Trạm xe buýt ở đâu?"
      },
      {
        "stt": "69",
        "kr": "길 건너편에 있습니다.",
        "vn": "Ở bên kia đường."
      },
      {
        "stt": "70",
        "kr": "도와주셔서 감사합니다.",
        "vn": "Cảm ơn vì đã giúp."
      },
      {
        "stt": "71",
        "kr": "천만에요.",
        "vn": "Không có gì."
      },
      {
        "stt": "72",
        "kr": "관광객이십니까?",
        "vn": "Bạn là khách du lịch à?"
      },
      {
        "stt": "73",
        "kr": "네, 관광객입니다.",
        "vn": "Vâng, tôi là khách du lịch."
      },
      {
        "stt": "74",
        "kr": "한국이 처음이십니까?",
        "vn": "Đây là lần đầu bạn đến Hàn Quốc?"
      },
      {
        "stt": "75",
        "kr": "네, 처음입니다.",
        "vn": "Vâng, lần đầu."
      },
      {
        "stt": "76",
        "kr": "좋은 여행 되세요.",
        "vn": "Chúc chuyến đi tốt đẹp."
      },
      {
        "stt": "77",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "78",
        "kr": "사진을 찍어 주시겠습니까?",
        "vn": "Bạn có thể chụp ảnh giúp tôi không?"
      },
      {
        "stt": "79",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "80",
        "kr": "여기에서 찍어 주세요.",
        "vn": "Hãy chụp ở đây."
      },
      {
        "stt": "81",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "82",
        "kr": "이 근처에 식당이 있습니까?",
        "vn": "Gần đây có nhà hàng không?"
      },
      {
        "stt": "83",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "84",
        "kr": "어디입니까?",
        "vn": "Ở đâu?"
      },
      {
        "stt": "85",
        "kr": "저 골목에 있습니다.",
        "vn": "Ở con hẻm kia."
      },
      {
        "stt": "86",
        "kr": "유명한 식당입니까?",
        "vn": "Đó là nhà hàng nổi tiếng à?"
      },
      {
        "stt": "87",
        "kr": "네, 맛있습니다.",
        "vn": "Vâng, rất ngon."
      },
      {
        "stt": "88",
        "kr": "추천해 주셔서 감사합니다.",
        "vn": "Cảm ơn vì đã giới thiệu."
      },
      {
        "stt": "89",
        "kr": "천만에요.",
        "vn": "Không có gì."
      },
      {
        "stt": "90",
        "kr": "즐거운 여행 되세요.",
        "vn": "Chúc chuyến du lịch vui vẻ."
      },
      {
        "stt": "91",
        "kr": "공항까지 얼마나 멉니까?",
        "vn": "Từ đây đến sân bay xa không?"
      },
      {
        "stt": "92",
        "kr": "약 40분 걸립니다.",
        "vn": "Khoảng 40 phút."
      },
      {
        "stt": "93",
        "kr": "지금 출발하면 괜찮습니까?",
        "vn": "Nếu đi bây giờ có kịp không?"
      },
      {
        "stt": "94",
        "kr": "네, 괜찮습니다.",
        "vn": "Vâng, kịp."
      },
      {
        "stt": "95",
        "kr": "서둘러 주세요.",
        "vn": "Hãy đi nhanh giúp tôi."
      },
      {
        "stt": "96",
        "kr": "걱정하지 마세요.",
        "vn": "Đừng lo."
      },
      {
        "stt": "97",
        "kr": "곧 도착합니다.",
        "vn": "Sắp đến rồi."
      },
      {
        "stt": "98",
        "kr": "여행 잘 하세요.",
        "vn": "Chúc chuyến đi tốt đẹp."
      },
      {
        "stt": "99",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "100",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc bạn một ngày tốt lành."
      }
    ]
  },
  {
    "title": "Tình huống 5: Check-in khách sạn (호텔 체크인)",
    "items": [
      {
        "stt": "1",
        "kr": "안녕하세요.",
        "vn": "Xin chào."
      },
      {
        "stt": "2",
        "kr": "체크인하고 싶습니다.",
        "vn": "Tôi muốn làm thủ tục nhận phòng."
      },
      {
        "stt": "3",
        "kr": "예약을 했습니다.",
        "vn": "Tôi đã đặt phòng rồi."
      },
      {
        "stt": "4",
        "kr": "성함이 어떻게 되십니까?",
        "vn": "Tên của bạn là gì?"
      },
      {
        "stt": "5",
        "kr": "응옥아잉입니다.",
        "vn": "Tôi là Ngọc Ánh."
      },
      {
        "stt": "6",
        "kr": "여권을 보여 주세요.",
        "vn": "Vui lòng cho xem hộ chiếu."
      },
      {
        "stt": "7",
        "kr": "여기 있습니다.",
        "vn": "Đây ạ."
      },
      {
        "stt": "8",
        "kr": "예약을 확인하겠습니다.",
        "vn": "Chúng tôi sẽ kiểm tra đặt phòng."
      },
      {
        "stt": "9",
        "kr": "잠시만 기다려 주세요.",
        "vn": "Vui lòng chờ một chút."
      },
      {
        "stt": "10",
        "kr": "예약이 확인되었습니다.",
        "vn": "Đặt phòng đã được xác nhận."
      },
      {
        "stt": "11",
        "kr": "몇 박 머무르십니까?",
        "vn": "Bạn ở mấy đêm?"
      },
      {
        "stt": "12",
        "kr": "3박입니다.",
        "vn": "Ba đêm."
      },
      {
        "stt": "13",
        "kr": "싱글룸을 예약했습니다.",
        "vn": "Tôi đặt phòng đơn."
      },
      {
        "stt": "14",
        "kr": "더블룸을 예약했습니다.",
        "vn": "Tôi đặt phòng đôi."
      },
      {
        "stt": "15",
        "kr": "방이 준비되었습니다.",
        "vn": "Phòng đã sẵn sàng."
      },
      {
        "stt": "16",
        "kr": "체크인은 오후 3시부터 가능합니다.",
        "vn": "Nhận phòng từ 3 giờ chiều."
      },
      {
        "stt": "17",
        "kr": "조금 일찍 체크인할 수 있습니까?",
        "vn": "Tôi có thể check-in sớm không?"
      },
      {
        "stt": "18",
        "kr": "가능한지 확인해 보겠습니다.",
        "vn": "Tôi sẽ kiểm tra xem có thể không."
      },
      {
        "stt": "19",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, có thể."
      },
      {
        "stt": "20",
        "kr": "추가 요금이 있습니다.",
        "vn": "Có phí phụ thu."
      },
      {
        "stt": "21",
        "kr": "얼마입니까?",
        "vn": "Bao nhiêu tiền?"
      },
      {
        "stt": "22",
        "kr": "10달러입니다.",
        "vn": "10 đô la."
      },
      {
        "stt": "23",
        "kr": "괜찮습니다.",
        "vn": "Không sao."
      },
      {
        "stt": "24",
        "kr": "결제는 어떻게 하시겠습니까?",
        "vn": "Bạn muốn thanh toán thế nào?"
      },
      {
        "stt": "25",
        "kr": "현금으로 하겠습니다.",
        "vn": "Tôi trả tiền mặt."
      },
      {
        "stt": "26",
        "kr": "카드로 하겠습니다.",
        "vn": "Tôi trả bằng thẻ."
      },
      {
        "stt": "27",
        "kr": "카드를 주세요.",
        "vn": "Vui lòng đưa thẻ."
      },
      {
        "stt": "28",
        "kr": "결제가 완료되었습니다.",
        "vn": "Thanh toán đã xong."
      },
      {
        "stt": "29",
        "kr": "영수증을 드리겠습니다.",
        "vn": "Chúng tôi sẽ đưa biên lai."
      },
      {
        "stt": "30",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "31",
        "kr": "조식이 포함되어 있습니까?",
        "vn": "Có bao gồm bữa sáng không?"
      },
      {
        "stt": "32",
        "kr": "네, 포함되어 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "33",
        "kr": "조식은 몇 시입니까?",
        "vn": "Bữa sáng lúc mấy giờ?"
      },
      {
        "stt": "34",
        "kr": "아침 7시부터 10시까지입니다.",
        "vn": "Từ 7h đến 10h sáng."
      },
      {
        "stt": "35",
        "kr": "식당은 어디에 있습니까?",
        "vn": "Nhà hàng ở đâu?"
      },
      {
        "stt": "36",
        "kr": "1층에 있습니다.",
        "vn": "Ở tầng 1."
      },
      {
        "stt": "37",
        "kr": "와이파이가 있습니까?",
        "vn": "Có Wi-Fi không?"
      },
      {
        "stt": "38",
        "kr": "네, 무료입니다.",
        "vn": "Vâng, miễn phí."
      },
      {
        "stt": "39",
        "kr": "비밀번호는 무엇입니까?",
        "vn": "Mật khẩu là gì?"
      },
      {
        "stt": "40",
        "kr": "여기 적혀 있습니다.",
        "vn": "Được ghi ở đây."
      },
      {
        "stt": "41",
        "kr": "엘리베이터는 어디입니까?",
        "vn": "Thang máy ở đâu?"
      },
      {
        "stt": "42",
        "kr": "저쪽에 있습니다.",
        "vn": "Ở phía kia."
      },
      {
        "stt": "43",
        "kr": "방 번호는 무엇입니까?",
        "vn": "Số phòng là gì?"
      },
      {
        "stt": "44",
        "kr": "305호입니다.",
        "vn": "Phòng 305."
      },
      {
        "stt": "45",
        "kr": "이것은 방 열쇠입니다.",
        "vn": "Đây là chìa khóa phòng."
      },
      {
        "stt": "46",
        "kr": "카드 키입니다.",
        "vn": "Đây là thẻ phòng."
      },
      {
        "stt": "47",
        "kr": "짐을 도와드릴까요?",
        "vn": "Tôi có thể giúp hành lý không?"
      },
      {
        "stt": "48",
        "kr": "네, 부탁합니다.",
        "vn": "Vâng, làm ơn."
      },
      {
        "stt": "49",
        "kr": "짐이 많습니다.",
        "vn": "Tôi có nhiều hành lý."
      },
      {
        "stt": "50",
        "kr": "직원이 도와드리겠습니다.",
        "vn": "Nhân viên sẽ giúp bạn."
      },
      {
        "stt": "51",
        "kr": "수영장이 있습니까?",
        "vn": "Có hồ bơi không?"
      },
      {
        "stt": "52",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "53",
        "kr": "헬스장이 있습니까?",
        "vn": "Có phòng gym không?"
      },
      {
        "stt": "54",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "55",
        "kr": "몇 시까지 이용할 수 있습니까?",
        "vn": "Có thể dùng đến mấy giờ?"
      },
      {
        "stt": "56",
        "kr": "밤 10시까지입니다.",
        "vn": "Đến 10 giờ tối."
      },
      {
        "stt": "57",
        "kr": "세탁 서비스가 있습니까?",
        "vn": "Có dịch vụ giặt là không?"
      },
      {
        "stt": "58",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "59",
        "kr": "청소는 언제 합니까?",
        "vn": "Khi nào dọn phòng?"
      },
      {
        "stt": "60",
        "kr": "매일 합니다.",
        "vn": "Mỗi ngày."
      },
      {
        "stt": "61",
        "kr": "추가 수건을 받을 수 있습니까?",
        "vn": "Tôi có thể lấy thêm khăn không?"
      },
      {
        "stt": "62",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "63",
        "kr": "물 한 병 더 주세요.",
        "vn": "Cho tôi thêm một chai nước."
      },
      {
        "stt": "64",
        "kr": "곧 가져다 드리겠습니다.",
        "vn": "Chúng tôi sẽ mang lên ngay."
      },
      {
        "stt": "65",
        "kr": "에어컨이 작동하지 않습니다.",
        "vn": "Điều hòa không hoạt động."
      },
      {
        "stt": "66",
        "kr": "직원을 보내겠습니다.",
        "vn": "Chúng tôi sẽ cử nhân viên đến."
      },
      {
        "stt": "67",
        "kr": "방을 바꿀 수 있습니까?",
        "vn": "Tôi có thể đổi phòng không?"
      },
      {
        "stt": "68",
        "kr": "확인해 보겠습니다.",
        "vn": "Chúng tôi sẽ kiểm tra."
      },
      {
        "stt": "69",
        "kr": "가능합니다.",
        "vn": "Có thể."
      },
      {
        "stt": "70",
        "kr": "짐을 옮겨 드리겠습니다.",
        "vn": "Chúng tôi sẽ chuyển hành lý."
      },
      {
        "stt": "71",
        "kr": "도와주셔서 감사합니다.",
        "vn": "Cảm ơn vì đã giúp đỡ."
      },
      {
        "stt": "72",
        "kr": "천만에요.",
        "vn": "Không có gì."
      },
      {
        "stt": "73",
        "kr": "체크아웃은 몇 시입니까?",
        "vn": "Check-out lúc mấy giờ?"
      },
      {
        "stt": "74",
        "kr": "오전 11시입니다.",
        "vn": "11 giờ sáng."
      },
      {
        "stt": "75",
        "kr": "늦게 체크아웃할 수 있습니까?",
        "vn": "Tôi có thể check-out muộn không?"
      },
      {
        "stt": "76",
        "kr": "추가 요금이 있습니다.",
        "vn": "Có phí phụ thu."
      },
      {
        "stt": "77",
        "kr": "괜찮습니다.",
        "vn": "Không sao."
      },
      {
        "stt": "78",
        "kr": "공항까지 택시를 불러 주세요.",
        "vn": "Hãy gọi taxi ra sân bay giúp tôi."
      },
      {
        "stt": "79",
        "kr": "네, 알겠습니다.",
        "vn": "Vâng, tôi hiểu rồi."
      },
      {
        "stt": "80",
        "kr": "몇 시에 필요하십니까?",
        "vn": "Bạn cần lúc mấy giờ?"
      },
      {
        "stt": "81",
        "kr": "아침 7시에 부탁합니다.",
        "vn": "Làm ơn lúc 7h sáng."
      },
      {
        "stt": "82",
        "kr": "예약해 드리겠습니다.",
        "vn": "Chúng tôi sẽ đặt giúp bạn."
      },
      {
        "stt": "83",
        "kr": "모닝콜을 부탁합니다.",
        "vn": "Tôi muốn đặt báo thức."
      },
      {
        "stt": "84",
        "kr": "몇 시에 깨워 드릴까요?",
        "vn": "Bạn muốn đánh thức lúc mấy giờ?"
      },
      {
        "stt": "85",
        "kr": "아침 6시에 부탁합니다.",
        "vn": "Làm ơn lúc 6h sáng."
      },
      {
        "stt": "86",
        "kr": "알겠습니다.",
        "vn": "Được rồi."
      },
      {
        "stt": "87",
        "kr": "편안한 숙박 되세요.",
        "vn": "Chúc bạn ở thoải mái."
      },
      {
        "stt": "88",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "89",
        "kr": "문제가 있으면 연락하세요.",
        "vn": "Nếu có vấn đề hãy liên hệ."
      },
      {
        "stt": "90",
        "kr": "프런트로 전화하세요.",
        "vn": "Hãy gọi xuống lễ tân."
      },
      {
        "stt": "91",
        "kr": "번호는 0번입니다.",
        "vn": "Số là số 0."
      },
      {
        "stt": "92",
        "kr": "도와드리겠습니다.",
        "vn": "Chúng tôi sẽ giúp bạn."
      },
      {
        "stt": "93",
        "kr": "좋은 여행 되세요.",
        "vn": "Chúc chuyến du lịch vui vẻ."
      },
      {
        "stt": "94",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "95",
        "kr": "안녕히 주무세요.",
        "vn": "Chúc ngủ ngon."
      },
      {
        "stt": "96",
        "kr": "안녕히 계세요.",
        "vn": "Tạm biệt."
      },
      {
        "stt": "97",
        "kr": "내일 뵙겠습니다.",
        "vn": "Hẹn gặp ngày mai."
      },
      {
        "stt": "98",
        "kr": "즐거운 여행 되세요.",
        "vn": "Chúc chuyến đi vui vẻ."
      },
      {
        "stt": "99",
        "kr": "다시 방문해 주세요.",
        "vn": "Hãy quay lại lần nữa."
      },
      {
        "stt": "100",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc bạn một ngày tốt lành."
      }
    ]
  },
  {
    "title": "Tình huống 6: Đi ăn ở nhà hàng (식당에서 주문하기)",
    "items": [
      {
        "stt": "1",
        "kr": "식당이 어디에 있습니까?",
        "vn": "Nhà hàng ở đâu?"
      },
      {
        "stt": "2",
        "kr": "이 근처에 식당이 있습니까?",
        "vn": "Gần đây có nhà hàng không?"
      },
      {
        "stt": "3",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "4",
        "kr": "추천해 주세요.",
        "vn": "Hãy giới thiệu giúp tôi."
      },
      {
        "stt": "5",
        "kr": "한국 음식 식당이 있습니까?",
        "vn": "Có nhà hàng món Hàn không?"
      },
      {
        "stt": "6",
        "kr": "저기 있습니다.",
        "vn": "Ở đằng kia."
      },
      {
        "stt": "7",
        "kr": "예약하셨습니까?",
        "vn": "Bạn đã đặt bàn chưa?"
      },
      {
        "stt": "8",
        "kr": "아니요, 예약하지 않았습니다.",
        "vn": "Không, tôi chưa đặt."
      },
      {
        "stt": "9",
        "kr": "몇 분이세요?",
        "vn": "Mấy người vậy?"
      },
      {
        "stt": "10",
        "kr": "두 명입니다.",
        "vn": "Hai người."
      },
      {
        "stt": "11",
        "kr": "이쪽으로 오세요.",
        "vn": "Mời đi lối này."
      },
      {
        "stt": "12",
        "kr": "여기 앉으세요.",
        "vn": "Mời ngồi đây."
      },
      {
        "stt": "13",
        "kr": "메뉴판 주세요.",
        "vn": "Cho tôi menu."
      },
      {
        "stt": "14",
        "kr": "네, 여기 있습니다.",
        "vn": "Vâng, đây ạ."
      },
      {
        "stt": "15",
        "kr": "추천 메뉴가 무엇입니까?",
        "vn": "Món nào được giới thiệu?"
      },
      {
        "stt": "16",
        "kr": "불고기가 유명합니다.",
        "vn": "Bulgogi rất nổi tiếng."
      },
      {
        "stt": "17",
        "kr": "김치찌개도 맛있습니다.",
        "vn": "Kimchi jjigae cũng ngon."
      },
      {
        "stt": "18",
        "kr": "이거 주세요.",
        "vn": "Cho tôi món này."
      },
      {
        "stt": "19",
        "kr": "불고기 하나 주세요.",
        "vn": "Cho tôi một bulgogi."
      },
      {
        "stt": "20",
        "kr": "김치찌개 하나 주세요.",
        "vn": "Cho tôi một kimchi jjigae."
      },
      {
        "stt": "21",
        "kr": "밥도 주세요.",
        "vn": "Cho tôi cơm nữa."
      },
      {
        "stt": "22",
        "kr": "음료수는 무엇이 있습니까?",
        "vn": "Có đồ uống gì?"
      },
      {
        "stt": "23",
        "kr": "콜라, 사이다, 물이 있습니다.",
        "vn": "Có cola, soda và nước."
      },
      {
        "stt": "24",
        "kr": "물 주세요.",
        "vn": "Cho tôi nước."
      },
      {
        "stt": "25",
        "kr": "콜라 하나 주세요.",
        "vn": "Cho tôi một cola."
      },
      {
        "stt": "26",
        "kr": "맥주는 있습니까?",
        "vn": "Có bia không?"
      },
      {
        "stt": "27",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "28",
        "kr": "맥주 하나 주세요.",
        "vn": "Cho tôi một bia."
      },
      {
        "stt": "29",
        "kr": "얼마나 걸립니까?",
        "vn": "Mất bao lâu?"
      },
      {
        "stt": "30",
        "kr": "10분 정도 걸립니다.",
        "vn": "Khoảng 10 phút."
      },
      {
        "stt": "31",
        "kr": "알겠습니다.",
        "vn": "Tôi hiểu rồi."
      },
      {
        "stt": "32",
        "kr": "조금 기다려 주세요.",
        "vn": "Hãy chờ một chút."
      },
      {
        "stt": "33",
        "kr": "음식 나왔습니다.",
        "vn": "Món ăn đã ra rồi."
      },
      {
        "stt": "34",
        "kr": "맛있게 드세요.",
        "vn": "Chúc ngon miệng."
      },
      {
        "stt": "35",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "36",
        "kr": "정말 맛있습니다.",
        "vn": "Thật sự rất ngon."
      },
      {
        "stt": "37",
        "kr": "조금 맵습니다.",
        "vn": "Hơi cay."
      },
      {
        "stt": "38",
        "kr": "덜 맵게 해 주세요.",
        "vn": "Hãy làm ít cay hơn."
      },
      {
        "stt": "39",
        "kr": "물 좀 더 주세요.",
        "vn": "Cho tôi thêm nước."
      },
      {
        "stt": "40",
        "kr": "반찬을 더 주세요.",
        "vn": "Cho thêm đồ ăn kèm."
      },
      {
        "stt": "41",
        "kr": "네, 알겠습니다.",
        "vn": "Vâng, tôi hiểu."
      },
      {
        "stt": "42",
        "kr": "김치를 더 주세요.",
        "vn": "Cho thêm kimchi."
      },
      {
        "stt": "43",
        "kr": "숟가락 주세요.",
        "vn": "Cho tôi thìa."
      },
      {
        "stt": "44",
        "kr": "젓가락 주세요.",
        "vn": "Cho tôi đũa."
      },
      {
        "stt": "45",
        "kr": "포크 있습니까?",
        "vn": "Có nĩa không?"
      },
      {
        "stt": "46",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "47",
        "kr": "포크 주세요.",
        "vn": "Cho tôi nĩa."
      },
      {
        "stt": "48",
        "kr": "냅킨 주세요.",
        "vn": "Cho tôi khăn giấy."
      },
      {
        "stt": "49",
        "kr": "휴지가 어디에 있습니까?",
        "vn": "Khăn giấy ở đâu?"
      },
      {
        "stt": "50",
        "kr": "여기 있습니다.",
        "vn": "Ở đây."
      },
      {
        "stt": "51",
        "kr": "음식이 정말 맛있습니다.",
        "vn": "Món ăn thật sự ngon."
      },
      {
        "stt": "52",
        "kr": "한국 음식이 좋습니다.",
        "vn": "Tôi thích đồ ăn Hàn Quốc."
      },
      {
        "stt": "53",
        "kr": "처음 먹어 봅니다.",
        "vn": "Tôi ăn lần đầu."
      },
      {
        "stt": "54",
        "kr": "매우 만족합니다.",
        "vn": "Tôi rất hài lòng."
      },
      {
        "stt": "55",
        "kr": "조금 짭니다.",
        "vn": "Hơi mặn."
      },
      {
        "stt": "56",
        "kr": "괜찮습니다.",
        "vn": "Không sao."
      },
      {
        "stt": "57",
        "kr": "포장해 주세요.",
        "vn": "Hãy gói mang đi."
      },
      {
        "stt": "58",
        "kr": "남은 음식 포장해 주세요.",
        "vn": "Gói phần ăn còn lại giúp tôi."
      },
      {
        "stt": "59",
        "kr": "네, 포장해 드리겠습니다.",
        "vn": "Vâng, tôi sẽ gói lại."
      },
      {
        "stt": "60",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "61",
        "kr": "계산해 주세요.",
        "vn": "Tính tiền giúp tôi."
      },
      {
        "stt": "62",
        "kr": "네, 잠시만요.",
        "vn": "Vâng, xin đợi một chút."
      },
      {
        "stt": "63",
        "kr": "얼마입니까?",
        "vn": "Bao nhiêu tiền?"
      },
      {
        "stt": "64",
        "kr": "30,000원입니다.",
        "vn": "30.000 won."
      },
      {
        "stt": "65",
        "kr": "카드로 계산할 수 있습니까?",
        "vn": "Có thể trả bằng thẻ không?"
      },
      {
        "stt": "66",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "67",
        "kr": "현금으로 내겠습니다.",
        "vn": "Tôi trả tiền mặt."
      },
      {
        "stt": "68",
        "kr": "영수증 주세요.",
        "vn": "Cho tôi hóa đơn."
      },
      {
        "stt": "69",
        "kr": "여기 영수증입니다.",
        "vn": "Đây là hóa đơn."
      },
      {
        "stt": "70",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "71",
        "kr": "잘 먹었습니다.",
        "vn": "Tôi đã ăn rất ngon."
      },
      {
        "stt": "72",
        "kr": "또 오겠습니다.",
        "vn": "Tôi sẽ quay lại."
      },
      {
        "stt": "73",
        "kr": "안녕히 가세요.",
        "vn": "Tạm biệt."
      },
      {
        "stt": "74",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc bạn một ngày tốt lành."
      },
      {
        "stt": "75",
        "kr": "식당이 깨끗합니다.",
        "vn": "Nhà hàng rất sạch."
      },
      {
        "stt": "76",
        "kr": "서비스가 좋습니다.",
        "vn": "Dịch vụ tốt."
      },
      {
        "stt": "77",
        "kr": "직원들이 친절합니다.",
        "vn": "Nhân viên thân thiện."
      },
      {
        "stt": "78",
        "kr": "이 식당이 유명합니까?",
        "vn": "Nhà hàng này nổi tiếng không?"
      },
      {
        "stt": "79",
        "kr": "네, 유명합니다.",
        "vn": "Vâng, rất nổi tiếng."
      },
      {
        "stt": "80",
        "kr": "관광객이 많습니다.",
        "vn": "Có nhiều khách du lịch."
      },
      {
        "stt": "81",
        "kr": "현지 음식입니까?",
        "vn": "Đây là món địa phương à?"
      },
      {
        "stt": "82",
        "kr": "네, 전통 음식입니다.",
        "vn": "Vâng, là món truyền thống."
      },
      {
        "stt": "83",
        "kr": "추천 감사합니다.",
        "vn": "Cảm ơn vì đã giới thiệu."
      },
      {
        "stt": "84",
        "kr": "천만에요.",
        "vn": "Không có gì."
      },
      {
        "stt": "85",
        "kr": "매일 영업합니까?",
        "vn": "Mở cửa mỗi ngày không?"
      },
      {
        "stt": "86",
        "kr": "네, 매일 영업합니다.",
        "vn": "Vâng, mở mỗi ngày."
      },
      {
        "stt": "87",
        "kr": "몇 시에 닫습니까?",
        "vn": "Mấy giờ đóng cửa?"
      },
      {
        "stt": "88",
        "kr": "밤 10시에 닫습니다.",
        "vn": "Đóng cửa lúc 10 giờ tối."
      },
      {
        "stt": "89",
        "kr": "알겠습니다.",
        "vn": "Tôi hiểu rồi."
      },
      {
        "stt": "90",
        "kr": "다음에 또 오겠습니다.",
        "vn": "Lần sau tôi sẽ quay lại."
      },
      {
        "stt": "91",
        "kr": "한국 음식이 정말 맛있습니다.",
        "vn": "Đồ ăn Hàn Quốc rất ngon."
      },
      {
        "stt": "92",
        "kr": "좋은 경험이었습니다.",
        "vn": "Đây là trải nghiệm tốt."
      },
      {
        "stt": "93",
        "kr": "여행이 즐겁습니다.",
        "vn": "Chuyến du lịch rất vui."
      },
      {
        "stt": "94",
        "kr": "추천 감사합니다.",
        "vn": "Cảm ơn vì gợi ý."
      },
      {
        "stt": "95",
        "kr": "또 만나요.",
        "vn": "Hẹn gặp lại."
      },
      {
        "stt": "96",
        "kr": "안녕히 계세요.",
        "vn": "Tạm biệt."
      },
      {
        "stt": "97",
        "kr": "좋은 저녁 보내세요.",
        "vn": "Chúc buổi tối tốt lành."
      },
      {
        "stt": "98",
        "kr": "행복한 하루 되세요.",
        "vn": "Chúc một ngày hạnh phúc."
      },
      {
        "stt": "99",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "100",
        "kr": "다시 방문하겠습니다.",
        "vn": "Tôi sẽ ghé thăm lại."
      }
    ]
  },
  {
    "title": "Tình huống 7: Mua sắm (쇼핑하기)",
    "items": [
      {
        "stt": "1",
        "kr": "가게가 어디에 있습니까?",
        "vn": "Cửa hàng ở đâu?"
      },
      {
        "stt": "2",
        "kr": "이 근처에 쇼핑몰이 있습니까?",
        "vn": "Gần đây có trung tâm mua sắm không?"
      },
      {
        "stt": "3",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "4",
        "kr": "저쪽에 있습니다.",
        "vn": "Ở phía kia."
      },
      {
        "stt": "5",
        "kr": "몇 시에 문을 엽니까?",
        "vn": "Mấy giờ mở cửa?"
      },
      {
        "stt": "6",
        "kr": "아침 10시에 엽니다.",
        "vn": "Mở cửa lúc 10 giờ sáng."
      },
      {
        "stt": "7",
        "kr": "몇 시에 닫습니까?",
        "vn": "Mấy giờ đóng cửa?"
      },
      {
        "stt": "8",
        "kr": "밤 9시에 닫습니다.",
        "vn": "Đóng cửa lúc 9 giờ tối."
      },
      {
        "stt": "9",
        "kr": "이거 얼마입니까?",
        "vn": "Cái này bao nhiêu tiền?"
      },
      {
        "stt": "10",
        "kr": "20,000원입니다.",
        "vn": "20.000 won."
      },
      {
        "stt": "11",
        "kr": "조금 비쌉니다.",
        "vn": "Hơi đắt."
      },
      {
        "stt": "12",
        "kr": "할인 있습니까?",
        "vn": "Có giảm giá không?"
      },
      {
        "stt": "13",
        "kr": "네, 할인 있습니다.",
        "vn": "Vâng, có giảm giá."
      },
      {
        "stt": "14",
        "kr": "얼마까지 할인합니까?",
        "vn": "Giảm đến bao nhiêu?"
      },
      {
        "stt": "15",
        "kr": "10% 할인합니다.",
        "vn": "Giảm 10%."
      },
      {
        "stt": "16",
        "kr": "조금 더 싸게 해 주세요.",
        "vn": "Hãy giảm giá thêm chút."
      },
      {
        "stt": "17",
        "kr": "죄송하지만 어렵습니다.",
        "vn": "Xin lỗi nhưng khó."
      },
      {
        "stt": "18",
        "kr": "알겠습니다.",
        "vn": "Tôi hiểu rồi."
      },
      {
        "stt": "19",
        "kr": "이거 좋아 보입니다.",
        "vn": "Cái này trông đẹp."
      },
      {
        "stt": "20",
        "kr": "색깔이 마음에 듭니다.",
        "vn": "Tôi thích màu này."
      },
      {
        "stt": "21",
        "kr": "다른 색이 있습니까?",
        "vn": "Có màu khác không?"
      },
      {
        "stt": "22",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "23",
        "kr": "이 색도 있습니다.",
        "vn": "Có màu này nữa."
      },
      {
        "stt": "24",
        "kr": "사이즈가 있습니까?",
        "vn": "Có size không?"
      },
      {
        "stt": "25",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "26",
        "kr": "M 사이즈 주세요.",
        "vn": "Cho tôi size M."
      },
      {
        "stt": "27",
        "kr": "L 사이즈 있습니까?",
        "vn": "Có size L không?"
      },
      {
        "stt": "28",
        "kr": "죄송하지만 없습니다.",
        "vn": "Xin lỗi nhưng không có."
      },
      {
        "stt": "29",
        "kr": "입어 봐도 됩니까?",
        "vn": "Tôi thử được không?"
      },
      {
        "stt": "30",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "31",
        "kr": "탈의실이 어디에 있습니까?",
        "vn": "Phòng thử đồ ở đâu?"
      },
      {
        "stt": "32",
        "kr": "저쪽에 있습니다.",
        "vn": "Ở phía kia."
      },
      {
        "stt": "33",
        "kr": "조금 큽니다.",
        "vn": "Hơi rộng."
      },
      {
        "stt": "34",
        "kr": "조금 작습니다.",
        "vn": "Hơi chật."
      },
      {
        "stt": "35",
        "kr": "다른 사이즈 주세요.",
        "vn": "Cho tôi size khác."
      },
      {
        "stt": "36",
        "kr": "이 사이즈가 좋습니다.",
        "vn": "Size này vừa."
      },
      {
        "stt": "37",
        "kr": "정말 마음에 듭니다.",
        "vn": "Tôi rất thích."
      },
      {
        "stt": "38",
        "kr": "이거 살게요.",
        "vn": "Tôi sẽ mua cái này."
      },
      {
        "stt": "39",
        "kr": "이것도 주세요.",
        "vn": "Cho tôi cả cái này nữa."
      },
      {
        "stt": "40",
        "kr": "두 개 주세요.",
        "vn": "Cho tôi hai cái."
      },
      {
        "stt": "41",
        "kr": "선물용입니다.",
        "vn": "Đây là để làm quà."
      },
      {
        "stt": "42",
        "kr": "포장해 주세요.",
        "vn": "Hãy gói lại giúp tôi."
      },
      {
        "stt": "43",
        "kr": "네, 포장해 드리겠습니다.",
        "vn": "Vâng, tôi sẽ gói."
      },
      {
        "stt": "44",
        "kr": "계산은 어디에서 합니까?",
        "vn": "Thanh toán ở đâu?"
      },
      {
        "stt": "45",
        "kr": "저쪽 계산대에서 합니다.",
        "vn": "Thanh toán ở quầy kia."
      },
      {
        "stt": "46",
        "kr": "카드로 계산할 수 있습니까?",
        "vn": "Có thể trả bằng thẻ không?"
      },
      {
        "stt": "47",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "48",
        "kr": "현금으로 내겠습니다.",
        "vn": "Tôi trả tiền mặt."
      },
      {
        "stt": "49",
        "kr": "영수증 주세요.",
        "vn": "Cho tôi hóa đơn."
      },
      {
        "stt": "50",
        "kr": "여기 영수증입니다.",
        "vn": "Đây là hóa đơn."
      },
      {
        "stt": "51",
        "kr": "쇼핑백 주세요.",
        "vn": "Cho tôi túi mua sắm."
      },
      {
        "stt": "52",
        "kr": "네, 여기 있습니다.",
        "vn": "Vâng, đây ạ."
      },
      {
        "stt": "53",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "54",
        "kr": "천만에요.",
        "vn": "Không có gì."
      },
      {
        "stt": "55",
        "kr": "이 가게가 유명합니까?",
        "vn": "Cửa hàng này nổi tiếng không?"
      },
      {
        "stt": "56",
        "kr": "네, 유명합니다.",
        "vn": "Vâng, rất nổi tiếng."
      },
      {
        "stt": "57",
        "kr": "관광객이 많이 옵니다.",
        "vn": "Nhiều khách du lịch đến."
      },
      {
        "stt": "58",
        "kr": "품질이 좋습니다.",
        "vn": "Chất lượng tốt."
      },
      {
        "stt": "59",
        "kr": "가격이 괜찮습니다.",
        "vn": "Giá cả hợp lý."
      },
      {
        "stt": "60",
        "kr": "세일 중입니까?",
        "vn": "Đang giảm giá không?"
      },
      {
        "stt": "61",
        "kr": "네, 세일 중입니다.",
        "vn": "Vâng, đang giảm giá."
      },
      {
        "stt": "62",
        "kr": "몇 퍼센트 세일입니까?",
        "vn": "Giảm bao nhiêu phần trăm?"
      },
      {
        "stt": "63",
        "kr": "20% 세일입니다.",
        "vn": "Giảm 20%."
      },
      {
        "stt": "64",
        "kr": "좋습니다.",
        "vn": "Tốt."
      },
      {
        "stt": "65",
        "kr": "이거 두 개 주세요.",
        "vn": "Cho tôi hai cái này."
      },
      {
        "stt": "66",
        "kr": "친구 선물입니다.",
        "vn": "Đây là quà cho bạn."
      },
      {
        "stt": "67",
        "kr": "가족 선물입니다.",
        "vn": "Đây là quà cho gia đình."
      },
      {
        "stt": "68",
        "kr": "한국 기념품입니까?",
        "vn": "Đây là quà lưu niệm Hàn Quốc à?"
      },
      {
        "stt": "69",
        "kr": "네, 기념품입니다.",
        "vn": "Vâng, là quà lưu niệm."
      },
      {
        "stt": "70",
        "kr": "인기가 많습니다.",
        "vn": "Rất được ưa chuộng."
      },
      {
        "stt": "71",
        "kr": "추천 감사합니다.",
        "vn": "Cảm ơn vì đã giới thiệu."
      },
      {
        "stt": "72",
        "kr": "천만에요.",
        "vn": "Không có gì."
      },
      {
        "stt": "73",
        "kr": "다른 상품도 있습니까?",
        "vn": "Có sản phẩm khác không?"
      },
      {
        "stt": "74",
        "kr": "네, 많이 있습니다.",
        "vn": "Vâng, có nhiều."
      },
      {
        "stt": "75",
        "kr": "구경해 보세요.",
        "vn": "Hãy xem thử."
      },
      {
        "stt": "76",
        "kr": "잠깐만요.",
        "vn": "Xin chờ chút."
      },
      {
        "stt": "77",
        "kr": "생각해 보겠습니다.",
        "vn": "Tôi sẽ suy nghĩ thêm."
      },
      {
        "stt": "78",
        "kr": "조금 둘러보겠습니다.",
        "vn": "Tôi sẽ xem thêm một chút."
      },
      {
        "stt": "79",
        "kr": "필요하면 말씀하세요.",
        "vn": "Nếu cần hãy nói nhé."
      },
      {
        "stt": "80",
        "kr": "네, 감사합니다.",
        "vn": "Vâng, cảm ơn."
      },
      {
        "stt": "81",
        "kr": "이 가게가 마음에 듭니다.",
        "vn": "Tôi thích cửa hàng này."
      },
      {
        "stt": "82",
        "kr": "서비스가 좋습니다.",
        "vn": "Dịch vụ tốt."
      },
      {
        "stt": "83",
        "kr": "직원이 친절합니다.",
        "vn": "Nhân viên thân thiện."
      },
      {
        "stt": "84",
        "kr": "쇼핑이 즐겁습니다.",
        "vn": "Mua sắm rất vui."
      },
      {
        "stt": "85",
        "kr": "한국 쇼핑이 재미있습니다.",
        "vn": "Mua sắm ở Hàn Quốc rất thú vị."
      },
      {
        "stt": "86",
        "kr": "많이 샀습니다.",
        "vn": "Tôi đã mua nhiều đồ."
      },
      {
        "stt": "87",
        "kr": "짐이 많습니다.",
        "vn": "Tôi có nhiều hành lý."
      },
      {
        "stt": "88",
        "kr": "도와주셔서 감사합니다.",
        "vn": "Cảm ơn vì đã giúp."
      },
      {
        "stt": "89",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc một ngày tốt lành."
      },
      {
        "stt": "90",
        "kr": "또 오겠습니다.",
        "vn": "Tôi sẽ quay lại."
      },
      {
        "stt": "91",
        "kr": "안녕히 가세요.",
        "vn": "Tạm biệt."
      },
      {
        "stt": "92",
        "kr": "행복한 하루 되세요.",
        "vn": "Chúc một ngày hạnh phúc."
      },
      {
        "stt": "93",
        "kr": "여행이 즐겁습니다.",
        "vn": "Chuyến du lịch rất vui."
      },
      {
        "stt": "94",
        "kr": "좋은 경험이었습니다.",
        "vn": "Đây là trải nghiệm tốt."
      },
      {
        "stt": "95",
        "kr": "한국이 좋습니다.",
        "vn": "Tôi thích Hàn Quốc."
      },
      {
        "stt": "96",
        "kr": "다시 방문하겠습니다.",
        "vn": "Tôi sẽ quay lại."
      },
      {
        "stt": "97",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "98",
        "kr": "또 만나요.",
        "vn": "Hẹn gặp lại."
      },
      {
        "stt": "99",
        "kr": "좋은 저녁 보내세요.",
        "vn": "Chúc buổi tối tốt lành."
      },
      {
        "stt": "100",
        "kr": "안녕히 계세요.",
        "vn": "Tạm biệt."
      }
    ]
  },
  {
    "title": "Tình huống 8: Sử dụng phương tiện công cộng (대중교통 이용하기)",
    "items": [
      {
        "stt": "1",
        "kr": "지하철역이 어디에 있습니까?",
        "vn": "Ga tàu điện ở đâu?"
      },
      {
        "stt": "2",
        "kr": "이 근처에 버스 정류장이 있습니까?",
        "vn": "Gần đây có trạm xe buýt không?"
      },
      {
        "stt": "3",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "4",
        "kr": "저쪽에 있습니다.",
        "vn": "Ở phía kia."
      },
      {
        "stt": "5",
        "kr": "지하철을 타고 싶습니다.",
        "vn": "Tôi muốn đi tàu điện."
      },
      {
        "stt": "6",
        "kr": "버스를 타고 싶습니다.",
        "vn": "Tôi muốn đi xe buýt."
      },
      {
        "stt": "7",
        "kr": "어떤 버스를 타야 합니까?",
        "vn": "Tôi phải đi xe buýt nào?"
      },
      {
        "stt": "8",
        "kr": "몇 번 버스를 타세요.",
        "vn": "Hãy đi xe buýt số mấy."
      },
      {
        "stt": "9",
        "kr": "이 버스는 시청에 갑니까?",
        "vn": "Xe buýt này có đến tòa thị chính không?"
      },
      {
        "stt": "10",
        "kr": "네, 갑니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "11",
        "kr": "지하철 노선도가 있습니까?",
        "vn": "Có bản đồ tàu điện không?"
      },
      {
        "stt": "12",
        "kr": "네, 여기 있습니다.",
        "vn": "Vâng, đây ạ."
      },
      {
        "stt": "13",
        "kr": "어디에서 표를 삽니까?",
        "vn": "Mua vé ở đâu?"
      },
      {
        "stt": "14",
        "kr": "자동판매기에서 삽니다.",
        "vn": "Mua ở máy bán vé."
      },
      {
        "stt": "15",
        "kr": "카드로 결제할 수 있습니까?",
        "vn": "Có thể trả bằng thẻ không?"
      },
      {
        "stt": "16",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "17",
        "kr": "교통카드가 있습니까?",
        "vn": "Bạn có thẻ giao thông không?"
      },
      {
        "stt": "18",
        "kr": "아니요, 없습니다.",
        "vn": "Không, tôi không có."
      },
      {
        "stt": "19",
        "kr": "교통카드를 사고 싶습니다.",
        "vn": "Tôi muốn mua thẻ giao thông."
      },
      {
        "stt": "20",
        "kr": "얼마입니까?",
        "vn": "Bao nhiêu tiền?"
      },
      {
        "stt": "21",
        "kr": "5,000원입니다.",
        "vn": "5.000 won."
      },
      {
        "stt": "22",
        "kr": "충전하고 싶습니다.",
        "vn": "Tôi muốn nạp tiền."
      },
      {
        "stt": "23",
        "kr": "얼마 충전하시겠습니까?",
        "vn": "Bạn muốn nạp bao nhiêu?"
      },
      {
        "stt": "24",
        "kr": "10,000원 충전해 주세요.",
        "vn": "Nạp 10.000 won giúp tôi."
      },
      {
        "stt": "25",
        "kr": "네, 알겠습니다.",
        "vn": "Vâng, tôi hiểu rồi."
      },
      {
        "stt": "26",
        "kr": "이 지하철은 어디로 갑니까?",
        "vn": "Tàu điện này đi đâu?"
      },
      {
        "stt": "27",
        "kr": "서울역으로 갑니다.",
        "vn": "Đi đến ga Seoul."
      },
      {
        "stt": "28",
        "kr": "몇 정거장입니까?",
        "vn": "Mấy trạm?"
      },
      {
        "stt": "29",
        "kr": "세 정거장입니다.",
        "vn": "Ba trạm."
      },
      {
        "stt": "30",
        "kr": "환승해야 합니까?",
        "vn": "Có phải chuyển tuyến không?"
      },
      {
        "stt": "31",
        "kr": "네, 환승해야 합니다.",
        "vn": "Vâng, phải chuyển tuyến."
      },
      {
        "stt": "32",
        "kr": "어디에서 환승합니까?",
        "vn": "Chuyển tuyến ở đâu?"
      },
      {
        "stt": "33",
        "kr": "다음 역에서 환승하세요.",
        "vn": "Hãy chuyển ở trạm tiếp theo."
      },
      {
        "stt": "34",
        "kr": "이 버스는 공항에 갑니까?",
        "vn": "Xe buýt này có đến sân bay không?"
      },
      {
        "stt": "35",
        "kr": "아니요, 안 갑니다.",
        "vn": "Không, không đến."
      },
      {
        "stt": "36",
        "kr": "공항 버스는 어디에서 탑니까?",
        "vn": "Bắt xe buýt sân bay ở đâu?"
      },
      {
        "stt": "37",
        "kr": "저쪽 정류장에서 탑니다.",
        "vn": "Bắt ở trạm phía kia."
      },
      {
        "stt": "38",
        "kr": "지금 버스가 옵니까?",
        "vn": "Xe buýt sắp đến chưa?"
      },
      {
        "stt": "39",
        "kr": "네, 곧 옵니다.",
        "vn": "Vâng, sắp đến."
      },
      {
        "stt": "40",
        "kr": "얼마나 기다려야 합니까?",
        "vn": "Phải chờ bao lâu?"
      },
      {
        "stt": "41",
        "kr": "약 5분입니다.",
        "vn": "Khoảng 5 phút."
      },
      {
        "stt": "42",
        "kr": "버스가 왔습니다.",
        "vn": "Xe buýt đến rồi."
      },
      {
        "stt": "43",
        "kr": "여기에서 탑니다.",
        "vn": "Lên xe ở đây."
      },
      {
        "stt": "44",
        "kr": "카드를 찍으세요.",
        "vn": "Hãy quẹt thẻ."
      },
      {
        "stt": "45",
        "kr": "네, 알겠습니다.",
        "vn": "Vâng, tôi hiểu."
      },
      {
        "stt": "46",
        "kr": "자리가 있습니까?",
        "vn": "Có chỗ ngồi không?"
      },
      {
        "stt": "47",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "48",
        "kr": "여기 앉으세요.",
        "vn": "Hãy ngồi đây."
      },
      {
        "stt": "49",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "50",
        "kr": "천만에요.",
        "vn": "Không có gì."
      },
      {
        "stt": "51",
        "kr": "다음 정류장이 어디입니까?",
        "vn": "Trạm tiếp theo là đâu?"
      },
      {
        "stt": "52",
        "kr": "다음은 강남역입니다.",
        "vn": "Tiếp theo là ga Gangnam."
      },
      {
        "stt": "53",
        "kr": "여기에서 내려야 합니까?",
        "vn": "Tôi phải xuống ở đây không?"
      },
      {
        "stt": "54",
        "kr": "네, 여기에서 내리세요.",
        "vn": "Vâng, hãy xuống ở đây."
      },
      {
        "stt": "55",
        "kr": "문이 열립니다.",
        "vn": "Cửa sẽ mở."
      },
      {
        "stt": "56",
        "kr": "조심하세요.",
        "vn": "Hãy cẩn thận."
      },
      {
        "stt": "57",
        "kr": "내리겠습니다.",
        "vn": "Tôi sẽ xuống."
      },
      {
        "stt": "58",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "59",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc một ngày tốt lành."
      },
      {
        "stt": "60",
        "kr": "안녕히 가세요.",
        "vn": "Tạm biệt."
      },
      {
        "stt": "61",
        "kr": "지하철이 빠릅니다.",
        "vn": "Tàu điện rất nhanh."
      },
      {
        "stt": "62",
        "kr": "버스가 편합니다.",
        "vn": "Xe buýt rất tiện."
      },
      {
        "stt": "63",
        "kr": "사람이 많습니다.",
        "vn": "Rất đông người."
      },
      {
        "stt": "64",
        "kr": "조금 붐빕니다.",
        "vn": "Hơi đông."
      },
      {
        "stt": "65",
        "kr": "출근 시간입니다.",
        "vn": "Đang là giờ cao điểm."
      },
      {
        "stt": "66",
        "kr": "조금 기다려 주세요.",
        "vn": "Hãy chờ một chút."
      },
      {
        "stt": "67",
        "kr": "다음 버스를 타겠습니다.",
        "vn": "Tôi sẽ đi chuyến sau."
      },
      {
        "stt": "68",
        "kr": "괜찮습니다.",
        "vn": "Không sao."
      },
      {
        "stt": "69",
        "kr": "길을 잘 모르겠습니다.",
        "vn": "Tôi không biết đường."
      },
      {
        "stt": "70",
        "kr": "도와주시겠습니까?",
        "vn": "Bạn có thể giúp tôi không?"
      },
      {
        "stt": "71",
        "kr": "네, 도와드리겠습니다.",
        "vn": "Vâng, tôi sẽ giúp."
      },
      {
        "stt": "72",
        "kr": "어디에 가고 싶습니까?",
        "vn": "Bạn muốn đi đâu?"
      },
      {
        "stt": "73",
        "kr": "박물관에 가고 싶습니다.",
        "vn": "Tôi muốn đến bảo tàng."
      },
      {
        "stt": "74",
        "kr": "지하철을 타세요.",
        "vn": "Hãy đi tàu điện."
      },
      {
        "stt": "75",
        "kr": "두 정거장입니다.",
        "vn": "Hai trạm."
      },
      {
        "stt": "76",
        "kr": "그 다음에 버스를 타세요.",
        "vn": "Sau đó đi xe buýt."
      },
      {
        "stt": "77",
        "kr": "알겠습니다.",
        "vn": "Tôi hiểu rồi."
      },
      {
        "stt": "78",
        "kr": "도와주셔서 감사합니다.",
        "vn": "Cảm ơn vì đã giúp."
      },
      {
        "stt": "79",
        "kr": "천만에요.",
        "vn": "Không có gì."
      },
      {
        "stt": "80",
        "kr": "좋은 여행 되세요.",
        "vn": "Chúc chuyến đi tốt đẹp."
      },
      {
        "stt": "81",
        "kr": "한국 교통이 편리합니다.",
        "vn": "Giao thông Hàn Quốc rất tiện."
      },
      {
        "stt": "82",
        "kr": "지하철이 깨끗합니다.",
        "vn": "Tàu điện rất sạch."
      },
      {
        "stt": "83",
        "kr": "길 찾기가 쉽습니다.",
        "vn": "Tìm đường rất dễ."
      },
      {
        "stt": "84",
        "kr": "앱을 사용합니다.",
        "vn": "Tôi dùng ứng dụng."
      },
      {
        "stt": "85",
        "kr": "지도 앱이 도움이 됩니다.",
        "vn": "Ứng dụng bản đồ rất hữu ích."
      },
      {
        "stt": "86",
        "kr": "여행이 즐겁습니다.",
        "vn": "Chuyến du lịch rất vui."
      },
      {
        "stt": "87",
        "kr": "좋은 경험입니다.",
        "vn": "Đây là trải nghiệm tốt."
      },
      {
        "stt": "88",
        "kr": "한국이 좋습니다.",
        "vn": "Tôi thích Hàn Quốc."
      },
      {
        "stt": "89",
        "kr": "다시 오고 싶습니다.",
        "vn": "Tôi muốn quay lại."
      },
      {
        "stt": "90",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "91",
        "kr": "또 만나요.",
        "vn": "Hẹn gặp lại."
      },
      {
        "stt": "92",
        "kr": "안녕히 계세요.",
        "vn": "Tạm biệt."
      },
      {
        "stt": "93",
        "kr": "행복한 하루 되세요.",
        "vn": "Chúc một ngày hạnh phúc."
      },
      {
        "stt": "94",
        "kr": "좋은 저녁 보내세요.",
        "vn": "Chúc buổi tối tốt lành."
      },
      {
        "stt": "95",
        "kr": "안녕히 가세요.",
        "vn": "Tạm biệt."
      },
      {
        "stt": "96",
        "kr": "여행 잘 하세요.",
        "vn": "Chúc chuyến đi tốt đẹp."
      },
      {
        "stt": "97",
        "kr": "다시 방문하겠습니다.",
        "vn": "Tôi sẽ quay lại."
      },
      {
        "stt": "98",
        "kr": "정말 감사합니다.",
        "vn": "Cảm ơn rất nhiều."
      },
      {
        "stt": "99",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc một ngày tốt lành."
      },
      {
        "stt": "100",
        "kr": "안녕히 계세요.",
        "vn": "Tạm biệt."
      }
    ]
  },
  {
    "title": "Tình huống 9: Đi bệnh viện / nhà thuốc (병원 / 약국)",
    "items": [
      {
        "stt": "1",
        "kr": "병원이 어디에 있습니까?",
        "vn": "Bệnh viện ở đâu?"
      },
      {
        "stt": "2",
        "kr": "이 근처에 병원이 있습니까?",
        "vn": "Gần đây có bệnh viện không?"
      },
      {
        "stt": "3",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "4",
        "kr": "약국이 어디에 있습니까?",
        "vn": "Nhà thuốc ở đâu?"
      },
      {
        "stt": "5",
        "kr": "저쪽에 있습니다.",
        "vn": "Ở phía kia."
      },
      {
        "stt": "6",
        "kr": "아파서 병원에 가고 싶습니다.",
        "vn": "Tôi bị đau nên muốn đi bệnh viện."
      },
      {
        "stt": "7",
        "kr": "예약해야 합니까?",
        "vn": "Có cần đặt lịch không?"
      },
      {
        "stt": "8",
        "kr": "네, 예약해야 합니다.",
        "vn": "Vâng, cần đặt lịch."
      },
      {
        "stt": "9",
        "kr": "지금 진료할 수 있습니까?",
        "vn": "Bây giờ có thể khám không?"
      },
      {
        "stt": "10",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "11",
        "kr": "어디가 아프세요?",
        "vn": "Bạn đau ở đâu?"
      },
      {
        "stt": "12",
        "kr": "머리가 아픕니다.",
        "vn": "Tôi bị đau đầu."
      },
      {
        "stt": "13",
        "kr": "배가 아픕니다.",
        "vn": "Tôi bị đau bụng."
      },
      {
        "stt": "14",
        "kr": "목이 아픕니다.",
        "vn": "Tôi bị đau họng."
      },
      {
        "stt": "15",
        "kr": "열이 있습니다.",
        "vn": "Tôi bị sốt."
      },
      {
        "stt": "16",
        "kr": "기침이 납니다.",
        "vn": "Tôi bị ho."
      },
      {
        "stt": "17",
        "kr": "감기에 걸린 것 같습니다.",
        "vn": "Có lẽ tôi bị cảm."
      },
      {
        "stt": "18",
        "kr": "언제부터 아팠습니까?",
        "vn": "Bạn đau từ khi nào?"
      },
      {
        "stt": "19",
        "kr": "어제부터 아팠습니다.",
        "vn": "Tôi đau từ hôm qua."
      },
      {
        "stt": "20",
        "kr": "지금 많이 아픕니다.",
        "vn": "Bây giờ rất đau."
      },
      {
        "stt": "21",
        "kr": "어지럽습니다.",
        "vn": "Tôi bị chóng mặt."
      },
      {
        "stt": "22",
        "kr": "속이 안 좋습니다.",
        "vn": "Tôi thấy khó chịu trong bụng."
      },
      {
        "stt": "23",
        "kr": "토할 것 같습니다.",
        "vn": "Tôi có cảm giác muốn nôn."
      },
      {
        "stt": "24",
        "kr": "알레르기가 있습니까?",
        "vn": "Bạn có dị ứng không?"
      },
      {
        "stt": "25",
        "kr": "아니요, 없습니다.",
        "vn": "Không, tôi không có."
      },
      {
        "stt": "26",
        "kr": "약을 드리겠습니다.",
        "vn": "Tôi sẽ cho bạn thuốc."
      },
      {
        "stt": "27",
        "kr": "하루에 세 번 드세요.",
        "vn": "Uống ba lần một ngày."
      },
      {
        "stt": "28",
        "kr": "식후에 드세요.",
        "vn": "Uống sau khi ăn."
      },
      {
        "stt": "29",
        "kr": "물과 함께 드세요.",
        "vn": "Uống cùng nước."
      },
      {
        "stt": "30",
        "kr": "며칠 동안 드세요.",
        "vn": "Uống trong vài ngày."
      },
      {
        "stt": "31",
        "kr": "주사를 맞아야 합니까?",
        "vn": "Có cần tiêm không?"
      },
      {
        "stt": "32",
        "kr": "네, 필요합니다.",
        "vn": "Vâng, cần."
      },
      {
        "stt": "33",
        "kr": "조금 아플 수 있습니다.",
        "vn": "Có thể hơi đau."
      },
      {
        "stt": "34",
        "kr": "괜찮습니다.",
        "vn": "Không sao."
      },
      {
        "stt": "35",
        "kr": "검사를 하겠습니다.",
        "vn": "Chúng tôi sẽ kiểm tra."
      },
      {
        "stt": "36",
        "kr": "입을 벌리세요.",
        "vn": "Hãy mở miệng."
      },
      {
        "stt": "37",
        "kr": "숨을 깊이 쉬세요.",
        "vn": "Hãy hít thở sâu."
      },
      {
        "stt": "38",
        "kr": "괜찮으십니까?",
        "vn": "Bạn ổn chứ?"
      },
      {
        "stt": "39",
        "kr": "네, 괜찮습니다.",
        "vn": "Vâng, ổn."
      },
      {
        "stt": "40",
        "kr": "걱정하지 마세요.",
        "vn": "Đừng lo."
      },
      {
        "stt": "41",
        "kr": "약국에 가세요.",
        "vn": "Hãy đến nhà thuốc."
      },
      {
        "stt": "42",
        "kr": "이 처방전을 주세요.",
        "vn": "Đưa đơn thuốc này."
      },
      {
        "stt": "43",
        "kr": "약국이 어디에 있습니까?",
        "vn": "Nhà thuốc ở đâu?"
      },
      {
        "stt": "44",
        "kr": "병원 옆에 있습니다.",
        "vn": "Ở bên cạnh bệnh viện."
      },
      {
        "stt": "45",
        "kr": "이 약 주세요.",
        "vn": "Cho tôi thuốc này."
      },
      {
        "stt": "46",
        "kr": "두통약 있습니까?",
        "vn": "Có thuốc đau đầu không?"
      },
      {
        "stt": "47",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "48",
        "kr": "감기약도 있습니까?",
        "vn": "Có thuốc cảm không?"
      },
      {
        "stt": "49",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "50",
        "kr": "얼마입니까?",
        "vn": "Bao nhiêu tiền?"
      },
      {
        "stt": "51",
        "kr": "10,000원입니다.",
        "vn": "10.000 won."
      },
      {
        "stt": "52",
        "kr": "카드로 결제할 수 있습니까?",
        "vn": "Có thể trả bằng thẻ không?"
      },
      {
        "stt": "53",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "54",
        "kr": "현금으로 내겠습니다.",
        "vn": "Tôi trả tiền mặt."
      },
      {
        "stt": "55",
        "kr": "영수증 주세요.",
        "vn": "Cho tôi hóa đơn."
      },
      {
        "stt": "56",
        "kr": "여기 있습니다.",
        "vn": "Đây ạ."
      },
      {
        "stt": "57",
        "kr": "약은 언제 먹어야 합니까?",
        "vn": "Khi nào tôi uống thuốc?"
      },
      {
        "stt": "58",
        "kr": "식후에 드세요.",
        "vn": "Uống sau khi ăn."
      },
      {
        "stt": "59",
        "kr": "하루 세 번 드세요.",
        "vn": "Uống ba lần mỗi ngày."
      },
      {
        "stt": "60",
        "kr": "물을 많이 드세요.",
        "vn": "Hãy uống nhiều nước."
      },
      {
        "stt": "61",
        "kr": "충분히 쉬세요.",
        "vn": "Hãy nghỉ ngơi đầy đủ."
      },
      {
        "stt": "62",
        "kr": "술은 마시지 마세요.",
        "vn": "Đừng uống rượu."
      },
      {
        "stt": "63",
        "kr": "맵고 짠 음식은 피하세요.",
        "vn": "Tránh đồ cay và mặn."
      },
      {
        "stt": "64",
        "kr": "며칠 후에 다시 오세요.",
        "vn": "Hãy quay lại sau vài ngày."
      },
      {
        "stt": "65",
        "kr": "알겠습니다.",
        "vn": "Tôi hiểu rồi."
      },
      {
        "stt": "66",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "67",
        "kr": "천만에요.",
        "vn": "Không có gì."
      },
      {
        "stt": "68",
        "kr": "빨리 나으세요.",
        "vn": "Chúc bạn mau khỏe."
      },
      {
        "stt": "69",
        "kr": "도와주셔서 감사합니다.",
        "vn": "Cảm ơn vì đã giúp."
      },
      {
        "stt": "70",
        "kr": "걱정하지 마세요.",
        "vn": "Đừng lo."
      },
      {
        "stt": "71",
        "kr": "보험이 있습니까?",
        "vn": "Bạn có bảo hiểm không?"
      },
      {
        "stt": "72",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "73",
        "kr": "여권이 있습니까?",
        "vn": "Bạn có hộ chiếu không?"
      },
      {
        "stt": "74",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "75",
        "kr": "접수하세요.",
        "vn": "Hãy làm thủ tục."
      },
      {
        "stt": "76",
        "kr": "이름이 무엇입니까?",
        "vn": "Tên bạn là gì?"
      },
      {
        "stt": "77",
        "kr": "여기에 적어 주세요.",
        "vn": "Hãy viết vào đây."
      },
      {
        "stt": "78",
        "kr": "전화번호를 적어 주세요.",
        "vn": "Hãy viết số điện thoại."
      },
      {
        "stt": "79",
        "kr": "기다려 주세요.",
        "vn": "Hãy chờ một chút."
      },
      {
        "stt": "80",
        "kr": "곧 진료합니다.",
        "vn": "Sắp được khám."
      },
      {
        "stt": "81",
        "kr": "지금 괜찮습니까?",
        "vn": "Bây giờ bạn ổn chứ?"
      },
      {
        "stt": "82",
        "kr": "네, 조금 나아졌습니다.",
        "vn": "Vâng, tôi đỡ hơn rồi."
      },
      {
        "stt": "83",
        "kr": "약이 도움이 됩니다.",
        "vn": "Thuốc có tác dụng."
      },
      {
        "stt": "84",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "85",
        "kr": "건강이 중요합니다.",
        "vn": "Sức khỏe rất quan trọng."
      },
      {
        "stt": "86",
        "kr": "몸을 잘 돌보세요.",
        "vn": "Hãy chăm sóc sức khỏe."
      },
      {
        "stt": "87",
        "kr": "무리하지 마세요.",
        "vn": "Đừng làm việc quá sức."
      },
      {
        "stt": "88",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc một ngày tốt lành."
      },
      {
        "stt": "89",
        "kr": "안녕히 가세요.",
        "vn": "Tạm biệt."
      },
      {
        "stt": "90",
        "kr": "다시 오겠습니다.",
        "vn": "Tôi sẽ quay lại."
      },
      {
        "stt": "91",
        "kr": "정말 감사합니다.",
        "vn": "Cảm ơn rất nhiều."
      },
      {
        "stt": "92",
        "kr": "친절해서 감사합니다.",
        "vn": "Cảm ơn vì sự thân thiện."
      },
      {
        "stt": "93",
        "kr": "좋은 서비스입니다.",
        "vn": "Dịch vụ tốt."
      },
      {
        "stt": "94",
        "kr": "많이 좋아졌습니다.",
        "vn": "Tôi khỏe hơn nhiều."
      },
      {
        "stt": "95",
        "kr": "이제 괜찮습니다.",
        "vn": "Bây giờ ổn rồi."
      },
      {
        "stt": "96",
        "kr": "여행을 계속할 수 있습니다.",
        "vn": "Tôi có thể tiếp tục du lịch."
      },
      {
        "stt": "97",
        "kr": "정말 다행입니다.",
        "vn": "Thật may mắn."
      },
      {
        "stt": "98",
        "kr": "건강하세요.",
        "vn": "Chúc bạn khỏe mạnh."
      },
      {
        "stt": "99",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc một ngày tốt lành."
      },
      {
        "stt": "100",
        "kr": "안녕히 계세요.",
        "vn": "Tạm biệt."
      }
    ]
  },
  {
    "title": "Tình huống 10: Đi cửa hàng tiện lợi (편의점)",
    "items": [
      {
        "stt": "1",
        "kr": "편의점이 어디에 있습니까?",
        "vn": "Cửa hàng tiện lợi ở đâu?"
      },
      {
        "stt": "2",
        "kr": "이 근처에 편의점이 있습니까?",
        "vn": "Gần đây có cửa hàng tiện lợi không?"
      },
      {
        "stt": "3",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "4",
        "kr": "저쪽에 있습니다.",
        "vn": "Ở phía kia."
      },
      {
        "stt": "5",
        "kr": "24시간 영업합니까?",
        "vn": "Có mở 24 giờ không?"
      },
      {
        "stt": "6",
        "kr": "네, 24시간 영업합니다.",
        "vn": "Vâng, mở 24 giờ."
      },
      {
        "stt": "7",
        "kr": "물 한 병 주세요.",
        "vn": "Cho tôi một chai nước."
      },
      {
        "stt": "8",
        "kr": "커피 있습니까?",
        "vn": "Có cà phê không?"
      },
      {
        "stt": "9",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "10",
        "kr": "이거 얼마입니까?",
        "vn": "Cái này bao nhiêu tiền?"
      },
      {
        "stt": "11",
        "kr": "2,000원입니다.",
        "vn": "2.000 won."
      },
      {
        "stt": "12",
        "kr": "이거 주세요.",
        "vn": "Cho tôi cái này."
      },
      {
        "stt": "13",
        "kr": "라면 있습니까?",
        "vn": "Có mì ramen không?"
      },
      {
        "stt": "14",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "15",
        "kr": "전자레인지 사용할 수 있습니까?",
        "vn": "Có thể dùng lò vi sóng không?"
      },
      {
        "stt": "16",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "17",
        "kr": "여기에서 먹어도 됩니까?",
        "vn": "Tôi ăn ở đây được không?"
      },
      {
        "stt": "18",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "19",
        "kr": "젓가락 주세요.",
        "vn": "Cho tôi đũa."
      },
      {
        "stt": "20",
        "kr": "숟가락 주세요.",
        "vn": "Cho tôi thìa."
      },
      {
        "stt": "21",
        "kr": "냅킨 주세요.",
        "vn": "Cho tôi khăn giấy."
      },
      {
        "stt": "22",
        "kr": "봉투 주세요.",
        "vn": "Cho tôi túi."
      },
      {
        "stt": "23",
        "kr": "쇼핑백 주세요.",
        "vn": "Cho tôi túi mua sắm."
      },
      {
        "stt": "24",
        "kr": "카드로 계산할 수 있습니까?",
        "vn": "Có thể trả bằng thẻ không?"
      },
      {
        "stt": "25",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "26",
        "kr": "현금으로 내겠습니다.",
        "vn": "Tôi trả tiền mặt."
      },
      {
        "stt": "27",
        "kr": "영수증 주세요.",
        "vn": "Cho tôi hóa đơn."
      },
      {
        "stt": "28",
        "kr": "여기 영수증입니다.",
        "vn": "Đây là hóa đơn."
      },
      {
        "stt": "29",
        "kr": "화장실이 있습니까?",
        "vn": "Có nhà vệ sinh không?"
      },
      {
        "stt": "30",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "31",
        "kr": "어디에 있습니까?",
        "vn": "Ở đâu?"
      },
      {
        "stt": "32",
        "kr": "뒤쪽에 있습니다.",
        "vn": "Ở phía sau."
      },
      {
        "stt": "33",
        "kr": "충전기 있습니까?",
        "vn": "Có sạc điện thoại không?"
      },
      {
        "stt": "34",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "35",
        "kr": "휴대폰 충전하고 싶습니다.",
        "vn": "Tôi muốn sạc điện thoại."
      },
      {
        "stt": "36",
        "kr": "가능합니다.",
        "vn": "Được."
      },
      {
        "stt": "37",
        "kr": "맥주 있습니까?",
        "vn": "Có bia không?"
      },
      {
        "stt": "38",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "39",
        "kr": "얼마입니까?",
        "vn": "Bao nhiêu tiền?"
      },
      {
        "stt": "40",
        "kr": "4,000원입니다.",
        "vn": "4.000 won."
      },
      {
        "stt": "41",
        "kr": "할인 있습니까?",
        "vn": "Có giảm giá không?"
      },
      {
        "stt": "42",
        "kr": "오늘 세일입니다.",
        "vn": "Hôm nay đang giảm giá."
      },
      {
        "stt": "43",
        "kr": "도시락 있습니까?",
        "vn": "Có cơm hộp không?"
      },
      {
        "stt": "44",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "45",
        "kr": "이거 데워 주세요.",
        "vn": "Hãy hâm nóng cái này."
      },
      {
        "stt": "46",
        "kr": "네, 알겠습니다.",
        "vn": "Vâng, tôi hiểu rồi."
      },
      {
        "stt": "47",
        "kr": "여기에서 먹겠습니다.",
        "vn": "Tôi sẽ ăn ở đây."
      },
      {
        "stt": "48",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "49",
        "kr": "천만에요.",
        "vn": "Không có gì."
      },
      {
        "stt": "50",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc một ngày tốt lành."
      }
    ]
  },
  {
    "title": "Tình huống 11: Đi tham quan / hỏi thông tin du lịch (관광 안내)",
    "items": [
      {
        "stt": "1",
        "kr": "관광 안내소가 어디에 있습니까?",
        "vn": "Trung tâm thông tin du lịch ở đâu?"
      },
      {
        "stt": "2",
        "kr": "이 근처에 관광지가 있습니까?",
        "vn": "Gần đây có điểm tham quan không?"
      },
      {
        "stt": "3",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "4",
        "kr": "어디가 유명합니까?",
        "vn": "Nơi nào nổi tiếng?"
      },
      {
        "stt": "5",
        "kr": "이 박물관이 유명합니다.",
        "vn": "Bảo tàng này nổi tiếng."
      },
      {
        "stt": "6",
        "kr": "입장료가 얼마입니까?",
        "vn": "Vé vào cửa bao nhiêu?"
      },
      {
        "stt": "7",
        "kr": "10,000원입니다.",
        "vn": "10.000 won."
      },
      {
        "stt": "8",
        "kr": "학생 할인 있습니까?",
        "vn": "Có giảm giá cho sinh viên không?"
      },
      {
        "stt": "9",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "10",
        "kr": "몇 시에 엽니까?",
        "vn": "Mấy giờ mở cửa?"
      },
      {
        "stt": "11",
        "kr": "아침 9시에 엽니다.",
        "vn": "Mở cửa lúc 9 giờ sáng."
      },
      {
        "stt": "12",
        "kr": "몇 시에 닫습니까?",
        "vn": "Mấy giờ đóng cửa?"
      },
      {
        "stt": "13",
        "kr": "오후 6시에 닫습니다.",
        "vn": "Đóng cửa lúc 6 giờ chiều."
      },
      {
        "stt": "14",
        "kr": "사진 찍어도 됩니까?",
        "vn": "Có thể chụp ảnh không?"
      },
      {
        "stt": "15",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "16",
        "kr": "플래시는 사용하지 마세요.",
        "vn": "Đừng dùng đèn flash."
      },
      {
        "stt": "17",
        "kr": "화장실이 어디에 있습니까?",
        "vn": "Nhà vệ sinh ở đâu?"
      },
      {
        "stt": "18",
        "kr": "저쪽에 있습니다.",
        "vn": "Ở phía kia."
      },
      {
        "stt": "19",
        "kr": "기념품 가게가 있습니까?",
        "vn": "Có cửa hàng lưu niệm không?"
      },
      {
        "stt": "20",
        "kr": "네, 있습니다.",
        "vn": "Vâng, có."
      },
      {
        "stt": "21",
        "kr": "지도 있습니까?",
        "vn": "Có bản đồ không?"
      },
      {
        "stt": "22",
        "kr": "네, 여기 있습니다.",
        "vn": "Vâng, đây ạ."
      },
      {
        "stt": "23",
        "kr": "추천 관광지가 있습니까?",
        "vn": "Có điểm tham quan nào được giới thiệu không?"
      },
      {
        "stt": "24",
        "kr": "이 공원이 아름답습니다.",
        "vn": "Công viên này rất đẹp."
      },
      {
        "stt": "25",
        "kr": "걸어서 갈 수 있습니까?",
        "vn": "Có thể đi bộ không?"
      },
      {
        "stt": "26",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "27",
        "kr": "얼마나 걸립니까?",
        "vn": "Mất bao lâu?"
      },
      {
        "stt": "28",
        "kr": "10분 걸립니다.",
        "vn": "Mất 10 phút."
      },
      {
        "stt": "29",
        "kr": "사진을 찍어 주시겠습니까?",
        "vn": "Bạn chụp ảnh giúp tôi được không?"
      },
      {
        "stt": "30",
        "kr": "네, 가능합니다.",
        "vn": "Vâng, được."
      },
      {
        "stt": "31",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "32",
        "kr": "천만에요.",
        "vn": "Không có gì."
      },
      {
        "stt": "33",
        "kr": "풍경이 정말 아름답습니다.",
        "vn": "Phong cảnh thật đẹp."
      },
      {
        "stt": "34",
        "kr": "사람이 많습니다.",
        "vn": "Có nhiều người."
      },
      {
        "stt": "35",
        "kr": "날씨가 좋습니다.",
        "vn": "Thời tiết đẹp."
      },
      {
        "stt": "36",
        "kr": "여행이 즐겁습니다.",
        "vn": "Chuyến du lịch rất vui."
      },
      {
        "stt": "37",
        "kr": "이곳이 마음에 듭니다.",
        "vn": "Tôi thích nơi này."
      },
      {
        "stt": "38",
        "kr": "한국이 정말 아름답습니다.",
        "vn": "Hàn Quốc thật đẹp."
      },
      {
        "stt": "39",
        "kr": "다시 오고 싶습니다.",
        "vn": "Tôi muốn quay lại."
      },
      {
        "stt": "40",
        "kr": "좋은 경험입니다.",
        "vn": "Đây là trải nghiệm tốt."
      },
      {
        "stt": "41",
        "kr": "기념사진을 찍겠습니다.",
        "vn": "Tôi sẽ chụp ảnh kỷ niệm."
      },
      {
        "stt": "42",
        "kr": "이곳이 유명한 장소입니까?",
        "vn": "Đây là địa điểm nổi tiếng à?"
      },
      {
        "stt": "43",
        "kr": "네, 관광객이 많이 옵니다.",
        "vn": "Vâng, nhiều khách du lịch đến."
      },
      {
        "stt": "44",
        "kr": "추천 감사합니다.",
        "vn": "Cảm ơn vì đã giới thiệu."
      },
      {
        "stt": "45",
        "kr": "천만에요.",
        "vn": "Không có gì."
      },
      {
        "stt": "46",
        "kr": "좋은 여행 되세요.",
        "vn": "Chúc chuyến đi tốt đẹp."
      },
      {
        "stt": "47",
        "kr": "감사합니다.",
        "vn": "Cảm ơn."
      },
      {
        "stt": "48",
        "kr": "또 방문하겠습니다.",
        "vn": "Tôi sẽ quay lại."
      },
      {
        "stt": "49",
        "kr": "좋은 하루 보내세요.",
        "vn": "Chúc một ngày tốt lành."
      },
      {
        "stt": "50",
        "kr": "안녕히 계세요.",
        "vn": "Tạm biệt."
      }
    ]
  }
];

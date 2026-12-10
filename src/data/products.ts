export interface VolumeOption {
  id: string;
  label: string;
  shortLabel: string;
  skuSuffix: string;
  recommendation: string;
  packingType: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductDocument {
  id: string;
  title: string;
  code: string;
  format: string;
  summary: string;
  highlights: string[];
}

export interface EditorialSection {
  index: string;
  title: string;
  paragraphs?: string[];
  bullets?: { label?: string; text: string }[];
}

export interface OilProduct {
  id: string;
  sku: string;
  brand: string;
  name: string;
  category: string;
  subCategory: string;
  shortDesc: string;
  nutritionHighlight: string;
  storageGuide: string;
  usageNote: string;
  shelfLife: string;
  standard: string;
  technology: string;
  images: {
    url: string;
    alt: string;
    caption: string;
    fit?: 'cover' | 'contain';
    bgClass?: string;
  }[];
  volumes: VolumeOption[];
  introParagraphs: string[];
  editorialSections: EditorialSection[];
  specifications: ProductSpecRow[];
  usageSteps: {
    method: string;
    temperature: string;
    guidance: string;
  }[];
  documents: ProductDocument[];
}

export const COMPANY_INFO = {
  brand: 'DABACO OIL',
  division: 'DABACO FOOD – DABACO OIL',
  legalName: 'Công ty TNHH dầu thực vật DABACO',
  parentGroup: 'Thuộc Tập đoàn DABACO Việt Nam',
  logoUrl: '/assets/aistudio/image_14de4673.png',
  tagline:
    'Tiên phong ứng dụng công nghệ trích ly & tinh luyện dầu thực vật chuẩn Châu Âu, mang lại nguồn dinh dưỡng tinh khiết và an tâm trọn vẹn cho mọi gia đình.',
  headquarters: 'Cụm công nghiệp Tân Chi, xã Tân Chi, Thành phố Bắc Ninh',
  hotline: '0222.222.1888',
  hotlineTel: 'tel:02222221888',
  email: 'info@dabacooil.com.vn',
  zaloUrl: 'https://zalo.me',
  sourceUrl: 'https://dabacooil.com.vn/san-pham/dau-dau-nanh-coba',
  featureImage: '/assets/aistudio/image_180ee4e0.png',
};

export const COBA_PRODUCT: OilProduct = {
  id: 'coba',
  sku: 'SP00001',
  brand: 'DABACO',
  name: 'Dầu đậu nành Coba',
  category: 'Dầu đậu nành',
  subCategory: 'Dầu ăn tiêu dùng',
  shortDesc:
    'Dầu đậu nành cao cấp 100% nguyên chất, giàu Omega 3-6-9, Vitamin E và bổ sung Vitamin A, không chứa axit béo trans.',
  nutritionHighlight:
    'Giàu Vitamin E, Omega 3-6-9 và được bổ sung thêm Vitamin A (Vitamin A Palmitate) hỗ trợ hệ tim mạch và thị lực.',
  storageGuide: 'Bảo quản nơi khô ráo và thoáng mát, tránh ánh nắng trực tiếp.',
  usageNote:
    'Đóng nắp kín sau khi sử dụng; nên dùng hết trong vòng 30 ngày sau khi mở nắp.',
  shelfLife: '2 năm kể từ ngày sản xuất',
  standard: 'ISO 22000:2018',
  technology: 'Công nghệ Nano hiện đại & Tinh luyện chuẩn Châu Âu',
  images: [
    {
      url: '/assets/aistudio/image_697346c3.png',
      alt: 'Bộ sản phẩm Dầu đậu nành tự nhiên 100% Coba gồm chai 400ml, 1 Lít, 2 Lít và can 5 Lít bên hạt đậu nành',
      caption: 'Trọn bộ quy cách 400ml · 1 Lít · 2 Lít · 5 Lít',
      fit: 'contain',
      bgClass: 'bg-[#E9E1CD]',
    },
    {
      url: '/assets/aistudio/image_c2729ad4.png',
      alt: 'Các chai dầu đậu nành Coba tự nhiên 100% xếp cùng hạt đậu nành hình trái tim biểu trưng cho trái tim khỏe mọi nhà',
      caption: 'Tự nhiên 100% · Trái tim khỏe cho mọi nhà',
      fit: 'cover',
      bgClass: 'bg-[#EFECE4]',
    },
    {
      url: '/assets/aistudio/image_180ee4e0.png',
      alt: 'Hai chai dầu đậu nành Coba 1 Lít đặt trên thớt gỗ cùng bát hạt đậu nành vàng',
      caption: 'Chai 1 Lít Dầu đậu nành Coba Công nghệ Nano',
      fit: 'contain',
      bgClass: 'bg-[#201812]',
    },
  ],
  volumes: [
    {
      id: '400ml',
      label: 'Chai 400ml',
      shortLabel: '400ml',
      skuSuffix: 'SP00001-400',
      recommendation:
        'Phù hợp với nhu cầu sử dụng ít hoặc muốn trải nghiệm chất lượng dầu đậu nành cao cấp Coba.',
      packingType: 'Chai PET trong suốt nắp xanh lá kín khí',
    },
    {
      id: '1l',
      label: 'Chai 1 Lít',
      shortLabel: '1 Lít',
      skuSuffix: 'SP00001-1L',
      recommendation:
        'Thuận tiện cho nhu cầu nấu ăn thường xuyên hằng ngày của các gia đình Việt.',
      packingType: 'Chai PET 1 Lít dập nổi logo Coba, dễ cầm nắm',
    },
    {
      id: '2l',
      label: 'Chai 2 Lít',
      shortLabel: '2 Lít',
      skuSuffix: 'SP00001-2L',
      recommendation:
        'Phù hợp với gia đình có tần suất chế biến món ăn cao, tiết kiệm và tiện lợi.',
      packingType: 'Chai PET 2 Lít chắc chắn, dễ thao tác',
    },
    {
      id: '5l',
      label: 'Chai 5 Lít',
      shortLabel: '5 Lít',
      skuSuffix: 'SP00001-5L',
      recommendation:
        'Lựa chọn dung tích lớn cho gia đình đông người hoặc nhu cầu sử dụng nhiều.',
      packingType: 'Can 5 Lít quai xách chịu lực, nắp khóa an toàn',
    },
  ],
  introParagraphs: [
    'Dầu đậu nành cao cấp Coba là lựa chọn phù hợp cho những gia đình quan tâm đến chất lượng dinh dưỡng và sự an toàn trong mỗi bữa ăn. Được sản xuất từ 100% dầu đậu nành tự nhiên, sản phẩm cung cấp vitamin E, Omega 3-6-9 và được bổ sung vitamin A Palmitate, góp phần đa dạng hóa nguồn dưỡng chất trong chế độ ăn hằng ngày.',
    'Với hương vị tự nhiên, dễ sử dụng và phù hợp với nhiều phương pháp chế biến, dầu đậu nành Coba đồng hành cùng gia đình trong việc chuẩn bị những bữa ăn thơm ngon, tiện lợi và cân bằng dinh dưỡng.',
  ],
  editorialSections: [
    {
      index: '01',
      title: 'Thông tin sản phẩm dầu đậu nành Coba',
      bullets: [
        { label: 'Tên sản phẩm', text: 'Dầu đậu nành cao cấp Coba.' },
        { label: 'Thành phần', text: '100% dầu đậu nành tự nhiên.' },
        {
          label: 'Dinh dưỡng nổi bật',
          text: 'Vitamin E, Omega 3-6-9 và vitamin A Palmitate bổ sung.',
        },
        {
          label: 'Quy cách đóng gói',
          text: 'Chai 400 ml, 1 lít, 2 lít và 5 lít.',
        },
        { label: 'Hạn sử dụng', text: '2 năm kể từ ngày sản xuất.' },
        {
          label: 'Đối tượng sử dụng',
          text: 'Phù hợp với nhu cầu chế biến món ăn của các gia đình.',
        },
      ],
    },
    {
      index: '02',
      title: 'Ưu điểm nổi bật của dầu đậu nành cao cấp Coba',
      bullets: [
        { text: 'Dầu đậu nành tự nhiên 100%.' },
        {
          text: 'Giàu hàm lượng Omega 3-6-9, giàu vitamin E, tốt cho hệ tim mạch.',
        },
        {
          text: 'Bổ sung vitamin A theo khuyến nghị của Bộ Y tế, tốt cho thị lực.',
        },
        {
          text: 'Không sử dụng chất bảo quản, không Cholesterol, không Axit béo cấu hình Trans, không chất tạo màu, không hương liệu tạo mùi.',
        },
        {
          text: 'Công nghệ Nano hiện đại giúp giữ lại tối đa hàm lượng dinh dưỡng.',
        },
        {
          text: 'Tiêu chuẩn cao: ISO 22000:2018 tiêu chuẩn quản lý an toàn thực phẩm Quốc tế.',
        },
      ],
    },
    {
      index: '03',
      title: 'Quy cách đóng gói tiện lợi, dễ lựa chọn',
      paragraphs: [
        'Dầu đậu nành Coba được giới thiệu với nhiều dung tích khác nhau, đáp ứng nhu cầu sử dụng đa dạng:',
        'Việc lựa chọn dung tích phù hợp giúp người tiêu dùng chủ động hơn trong bảo quản, sử dụng và hạn chế lãng phí.',
      ],
      bullets: [
        {
          label: 'Chai 400 ml',
          text: 'Phù hợp với nhu cầu sử dụng ít hoặc muốn trải nghiệm sản phẩm.',
        },
        {
          label: 'Chai 1 lít',
          text: 'Thuận tiện cho nhu cầu nấu ăn thường xuyên của gia đình.',
        },
        {
          label: 'Chai 2 lít',
          text: 'Phù hợp với gia đình có tần suất chế biến món ăn cao.',
        },
        {
          label: 'Chai 5 lít',
          text: 'Lựa chọn dung tích lớn cho nhu cầu sử dụng nhiều.',
        },
      ],
    },
    {
      index: '04',
      title: 'Hướng dẫn bảo quản và sử dụng dầu đậu nành Coba',
      paragraphs: [
        'Để duy trì chất lượng sản phẩm, người dùng nên bảo quản dầu ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và nguồn nhiệt cao. Sau khi sử dụng, cần đậy kín nắp chai để hạn chế tiếp xúc với không khí và các yếu tố có thể ảnh hưởng đến chất lượng dầu.',
        'Đóng nắp kín sau khi sử dụng; nên dùng hết trong vòng 30 ngày sau khi mở nắp.',
      ],
    },
    {
      index: '05',
      title: 'Vì sao nên lựa chọn dầu đậu nành cao cấp Coba?',
      paragraphs: [
        'Với thành phần dầu đậu nành tự nhiên 100%, thông tin dinh dưỡng nổi bật và nhiều quy cách đóng gói, Coba là sản phẩm đáng cân nhắc cho nhu cầu chế biến món ăn hằng ngày của gia đình.',
        'Sản phẩm kết hợp tính tiện lợi trong sử dụng với khả năng ứng dụng đa dạng trong nấu nướng, giúp người nội trợ dễ dàng chuẩn bị nhiều món ăn khác nhau. Lựa chọn dầu ăn phù hợp, sử dụng đúng cách và duy trì chế độ dinh dưỡng cân bằng là những yếu tố quan trọng góp phần chăm sóc sức khỏe gia đình.',
      ],
    },
  ],
  specifications: [
    { label: 'Mã sản phẩm', value: 'SP00001' },
    { label: 'Nhãn hiệu', value: 'Coba — DABACO OIL' },
    { label: 'Nhóm sản phẩm', value: 'Dầu đậu nành · Dầu ăn tiêu dùng' },
    { label: 'Thành phần chính', value: '100% dầu đậu nành tự nhiên' },
    {
      label: 'Vi chất dinh dưỡng',
      value: 'Vitamin E, Omega 3-6-9 và Vitamin A Palmitate bổ sung',
    },
    {
      label: 'Chỉ tiêu an toàn',
      value: 'Không Cholesterol · Không Axit béo Trans · Không chất bảo quản',
    },
    {
      label: 'Phụ gia tạo màu / mùi',
      value: 'Không chất tạo màu · Không hương liệu tạo mùi',
    },
    {
      label: 'Công nghệ sản xuất',
      value: 'Công nghệ trích ly & tinh luyện chuẩn Châu Âu, công nghệ Nano',
    },
    {
      label: 'Tiêu chuẩn chất lượng',
      value: 'ISO 22000:2018 (Quản lý an toàn thực phẩm Quốc tế)',
    },
    { label: 'Quy cách đóng gói', value: 'Chai 400ml · 1 Lít · 2 Lít · 5 Lít' },
    { label: 'Hạn sử dụng', value: '2 năm kể từ ngày sản xuất' },
    { label: 'Khuyến nghị sau mở nắp', value: 'Dùng hết trong vòng 30 ngày' },
  ],
  usageSteps: [
    {
      method: 'Xào, nấu và kho món ăn hằng ngày',
      temperature: '150°C – 180°C',
      guidance:
        'Làm nóng chảo nhẹ trước khi cho dầu đậu nành Coba. Hương vị tự nhiên giúp món ăn thơm ngon, cân bằng dinh dưỡng.',
    },
    {
      method: 'Chiên rán & áp chảo thực phẩm',
      temperature: '170°C – 190°C',
      guidance:
        'Giúp bề mặt thực phẩm vàng đều, giữ độ mềm ẩm bên trong mà không làm biến đổi hương vị nguyên bản.',
    },
    {
      method: 'Trộn salad, ướp gia vị & nấu đồ ăn cho gia đình',
      temperature: 'Nhiệt độ phòng',
      guidance:
        'Nhờ 100% dầu đậu nành tự nhiên không hương liệu tạo mùi, dễ kết hợp linh hoạt trong nhiều món nguội và nước sốt.',
    },
    {
      method: 'Bảo quản sau khi mở nắp',
      temperature: 'Khô ráo, thoáng mát',
      guidance:
        'Tránh ánh nắng trực tiếp và nguồn nhiệt cao; luôn đóng nắp kín sau khi sử dụng và nên dùng hết trong vòng 30 ngày.',
    },
  ],
  documents: [
    {
      id: 'doc-spec',
      title: 'Hồ sơ thông tin Dầu đậu nành cao cấp Coba (SP00001)',
      code: 'DABACO-COBA-SP00001',
      format: 'Thông số sản phẩm',
      summary:
        'Tổng hợp thành phần 100% dầu đậu nành tự nhiên, Vitamin E, Omega 3-6-9, Vitamin A Palmitate theo khuyến nghị Bộ Y tế và quy cách 400ml / 1L / 2L / 5L.',
      highlights: [
        'Mã sản phẩm: SP00001',
        'Không Cholesterol · Không Axit béo Trans · Không chất bảo quản',
        'Hạn sử dụng: 2 năm kể từ ngày sản xuất',
      ],
    },
    {
      id: 'doc-iso',
      title: 'Tiêu chuẩn An toàn thực phẩm Quốc tế ISO 22000:2018',
      code: 'ISO-22000-2018-DABACO',
      format: 'Tiêu chuẩn chất lượng',
      summary:
        'Dây chuyền trích ly và tinh luyện dầu thực vật chuẩn Châu Âu kết hợp công nghệ Nano tại Công ty TNHH Dầu thực vật DABACO.',
      highlights: [
        'Công nghệ Nano hiện đại giữ lại tối đa hàm lượng dinh dưỡng',
        'Kiểm soát khép kín từ nguyên liệu đầu vào tới đóng chai thành phẩm',
        'Sản xuất tại Cụm công nghiệp Tân Chi, xã Tân Chi, TP. Bắc Ninh',
      ],
    },
    {
      id: 'doc-storage',
      title: 'Hướng dẫn chọn dung tích & bảo quản 30 ngày',
      code: 'DABACO-COBA-GUIDE',
      format: 'Hướng dẫn sử dụng',
      summary:
        'Khuyến nghị lựa chọn chai 400ml, 1 Lít, 2 Lít, 5 Lít theo tần suất nấu ăn và quy tắc đóng nắp kín bảo quản nơi thoáng mát.',
      highlights: [
        'Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp',
        'Đóng nắp kín ngay sau mỗi lần rót dầu',
        'Nên dùng hết trong vòng 30 ngày sau khi mở nắp',
      ],
    },
  ],
};

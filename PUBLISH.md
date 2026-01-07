# Hướng dẫn Publish Package lên NPM Registry

## Bước 1: Chuẩn bị Package Name

Nếu bạn muốn publish lên npm public registry, bạn **KHÔNG THỂ** sử dụng tên `cesium` vì đã được sử dụng. Bạn cần đổi tên package trong `package.json`:

```json
{
  "name": "@your-username/cesium" hoặc "cesium-custom" hoặc tên khác
}
```

**Lưu ý:** Nếu publish lên private registry hoặc scope riêng, bạn có thể giữ nguyên tên.

## Bước 2: Đảm bảo Build đã hoàn tất

Chạy lệnh build để tạo các file cần thiết:

```bash
npm run build-package
```

Lệnh này sẽ:

- Build website release (tạo `Build/CesiumUnminified`)
- Build minified Cesium (tạo `Build/Cesium`)
- Build apps (CesiumViewer và Sandcastle)

## Bước 3: Kiểm tra Files sẽ được Publish

Package sẽ bao gồm các file/folder sau (theo `.npmignore`):

- `Source/` - Source code
- `Build/Cesium/` - Minified build
- `Build/CesiumUnminified/` - Unminified build
- `index.cjs` - Entry point cho CommonJS
- `package.json`
- `README.md`, `LICENSE.md`, `CHANGES.md`

Các file/folder **KHÔNG** được include:

- `Apps/`, `Specs/`, `Documentation/`
- `Build/Apps`, `Build/Sandcastle`, `Build/Documentation`
- `scripts/`, `Tools/`, `ThirdParty/`
- `node_modules/`, `.git/`

## Bước 4: Đăng nhập NPM

### Nếu publish lên npm public registry

```bash
npm login
```

Nhập username, password và email của bạn.

### Nếu publish lên private registry hoặc scope

```bash
npm login --registry=https://your-registry-url.com
```

Hoặc cấu hình trong `.npmrc`:

```text
@your-scope:registry=https://your-registry-url.com
```

## Bước 5: Kiểm tra Package trước khi Publish

Chạy lệnh để xem package sẽ được publish như thế nào:

```bash
npm pack --dry-run
```

Hoặc tạo file .tgz để kiểm tra:

```bash
npm pack
```

File `.tgz` sẽ được tạo trong thư mục hiện tại. Bạn có thể giải nén và kiểm tra nội dung.

## Bước 6: Publish Package

### Publish lần đầu (public)

```bash
npm publish --access public
```

### Publish với scope (private hoặc public)

```bash
npm publish --access public
# hoặc
npm publish --access restricted  # cho private packages
```

### Publish với tag cụ thể

```bash
npm publish --tag beta
npm publish --tag latest
```

## Bước 7: Sử dụng Package sau khi Publish

Sau khi publish thành công, bạn có thể cài đặt và sử dụng:

```bash
npm install @your-username/cesium
```

Hoặc nếu dùng tên khác:

```bash
npm install cesium-custom
```

Sử dụng trong code:

```javascript
// ES6 Modules
import { Viewer } from "@your-username/cesium";
import "@your-username/cesium/Build/Cesium/Widgets/widgets.css";

// CommonJS
const cesium = require("@your-username/cesium");
```

## Lưu ý quan trọng

1. **Version:** Mỗi lần publish cần tăng version trong `package.json` (1.128.0 → 1.128.1, v.v.)

2. **Dependencies:** Package này phụ thuộc vào `@cesium/engine` và `@cesium/widgets`. Đảm bảo các package này cũng được publish hoặc có sẵn trong registry.

3. **Build Files:** Đảm bảo `Build/Cesium` và `Build/CesiumUnminified` đã được tạo trước khi publish.

4. **Workspace Packages:** Nếu sử dụng workspace, bạn có thể cần publish các workspace packages trước:
   ```bash
   npm publish --workspace=packages/engine
   npm publish --workspace=packages/widgets
   ```

## Troubleshooting

### Lỗi: Package name đã tồn tại

- Đổi tên package trong `package.json`
- Hoặc sử dụng scope: `@your-username/cesium`

### Lỗi: Missing dependencies

- Đảm bảo `@cesium/engine` và `@cesium/widgets` đã được publish
- Hoặc cài đặt từ local/private registry

### Lỗi: Build files không tồn tại

- Chạy `npm run build-package` trước khi publish
- Kiểm tra `Build/Cesium` và `Build/CesiumUnminified` có tồn tại không

// Type Imports
import verticalMenuData from '../../configs/verticalMenuData';

import type { HorizontalMenuDataType } from '@/types/menuTypes'
const horizontalMenuData = (): HorizontalMenuDataType[] => verticalMenuData() as HorizontalMenuDataType[];

export default horizontalMenuData

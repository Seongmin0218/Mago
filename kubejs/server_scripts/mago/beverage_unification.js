/**
 * Mago - Beverage Unification
 * Minecraft 1.21.1 / NeoForge / KubeJS
 *
 * Lemon Juice  : FDL -> ED
 * Orange Juice : FDL -> ED
 * Lemonade     : CD  -> ED
 *
 * ED 착즙기 및 Mixing Bowl 제조 방식 유지.
 * FDL 조합대 및 Create 가당 주스 제조 제거.
 */

// ==========================================
// 중복 음료 레시피 제거
// ==========================================

ServerEvents.recipes(event => {

  const FDL = 'fruitsdelight:'
  const ED = 'extradelight:'
  const CD = 'culturaldelights:'

  // ----------------------------------------
  // FDL Lemon Juice / Orange Juice
  // ----------------------------------------

  const FRUITS = [
    'lemon',
    'orange'
  ]

  FRUITS.forEach(fruit => {

    const juice = fruit + '_juice'

    // 조합대 제작
    event.remove({
      id: FDL + juice
    })

    // Create Mixer 유체 생산
    event.remove({
      id: FDL + 'mixing/flowing_' + juice
    })

    // Create Spout 병입
    event.remove({
      id: FDL + 'filling/' + juice
    })

    // Create Item Drain 병 비우기
    event.remove({
      id: FDL + 'emptying/' + juice + '_emptying'
    })

    // 추가 중복 음료 생산법 차단
    event.remove({
      output: FDL + juice
    })

    // 다른 모드에서 요구하는 주스 호환
    event.replaceInput(
      {},
      FDL + juice,
      ED + juice
    )

  })

  // ----------------------------------------
  // CD Lemonade -> ED Lemonade
  // ----------------------------------------

  event.remove({
    id: CD + 'lemonade'
  })

  event.remove({
    output: CD + 'lemonade'
  })

  event.replaceInput(
    {},
    CD + 'lemonade',
    ED + 'lemonade'
  )

})

// ==========================================
// 음료 태그 통합
// ==========================================

ServerEvents.tags('item', event => {

  const FDL = 'fruitsdelight:'
  const ED = 'extradelight:'
  const CD = 'culturaldelights:'

  const JUICE_TAGS = [
    'fruitsdelight:juice',
    'c:juice',
    'diet:fruits'
  ]

  JUICE_TAGS.forEach(tag => {

    event.remove(
      tag,
      FDL + 'lemon_juice'
    )

    event.remove(
      tag,
      FDL + 'orange_juice'
    )

    event.add(
      tag,
      ED + 'lemon_juice'
    )

    event.add(
      tag,
      ED + 'orange_juice'
    )

  })

  event.remove(
    'diet:fruits',
    CD + 'lemonade'
  )

  event.add(
    'diet:fruits',
    ED + 'lemonade'
  )

})

// ==========================================
// 중복 음료 아이템 JEI 숨김
// ==========================================

RecipeViewerEvents.removeEntries('item', event => {

  const RETIRED = [
    'fruitsdelight:lemon_juice',
    'fruitsdelight:orange_juice',
    'culturaldelights:lemonade'
  ]

  RETIRED.forEach(id => {
    event.remove(id)
  })

})

// ==========================================
// 중복 음료 유체 JEI 숨김
// ==========================================

RecipeViewerEvents.removeEntries('fluid', event => {

  event.remove(
    'fruitsdelight:lemon_juice'
  )

  event.remove(
    'fruitsdelight:orange_juice'
  )

})
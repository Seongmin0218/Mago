
/**
 * Mago Farm - Crop Unification
 * Minecraft 1.21.1 / NeoForge / KubeJS
 *
 * 대표 재배:
 * FD: 토마토, 쌀
 * ED: 옥수수, 레몬
 * CD: 오이
 * KC: 칠리
 * FR: 차, 커피
 * BWG: 블루베리
 * FDL: 오렌지, 사과
 *
 * 고유 음식 및 가공 단계를 유지한다.
 */

ServerEvents.recipes(event => {

  // ==========================================
  // CD -> ED 민트 및 레몬 통합
  // ==========================================

  // CD 레몬 상자 제작 및 해체 제거
  event.remove({
    id: 'culturaldelights:lemon_crate'
  })

  event.remove({
    id: 'culturaldelights:lemon'
  })

  // 중복 농산물 생산 레시피 제거
  event.remove({
    output: 'culturaldelights:lemon'
  })

  event.remove({
    output: 'culturaldelights:lemon_crate'
  })

  event.remove({
    output: 'culturaldelights:lemon_sapling'
  })

  event.remove({
    output: 'culturaldelights:mint'
  })

  // 기존 음식의 재료 호환
  event.replaceInput(
    {},
    'culturaldelights:mint',
    'extradelight:mint'
  )

  event.replaceInput(
    {},
    'culturaldelights:lemon',
    'extradelight:lemon'
  )

  event.replaceInput(
    {},
    'culturaldelights:lemon_crate',
    'extradelight:lemon_crate_item'
  )

  // ------------------------------------------
  // CD Mojito
  // 커스텀 Aging 레시피 명시적 재등록
  // ------------------------------------------

  event.remove({
    id: 'culturaldelights:aging/chilling/mojito'
  })

  event.custom({
    type: 'culturaldelights:aging',

    cooktime: 200,

    ingredients: [
      {
        item: 'culturaldelights:rum'
      },
      {
        item: 'extradelight:mint'
      },
      {
        item: 'minecraft:ice'
      },
      {
        item: 'minecraft:sugar'
      },
      {
        tag: 'c:fruits/lemon'
      },
      {
        tag: 'c:fruits/lemon'
      }
    ],

    temperature: 'cold',

    container: {
      item: 'minecraft:glass_bottle'
    },

    result: {
      id: 'culturaldelights:mojito',
      count: 1
    }

  }).id('culturaldelights:aging/chilling/mojito')

  // ==========================================
  // CD -> ED 옥수수 통합
  // ==========================================

  // CD 옥수수 낱알을 생성하는 도마 레시피 제거
  event.remove({ id: 'culturalrecipes:cutting/corn_kernels' })
  event.remove({ id: 'culturalrecipes:cutting/wild_corn' })

  // CD 옥수수 상자 제작 및 해체 제거
  event.remove({ id: 'culturalrecipes:corn_cob_crate' })
  event.remove({ id: 'culturalrecipes:from_crate/corn_cob' })

  // 중복 옥수수 아이템 생성 레시피 제거
  event.remove({ output: 'culturaldelights:corn_kernels' })
  event.remove({ output: 'culturaldelights:corn_cob' })
  event.remove({ output: 'culturaldelights:corn_cob_crate' })
  event.remove({ output: 'culturaldelights:wild_corn' })

  // CD 옥수수 낱알을 요구하는 레시피에 공용 종자 태그 적용
  // Tide's Delight Poke Bowl 및 CD Popcorn 포함
  event.replaceInput(
    {},
    'culturaldelights:corn_kernels',
    '#c:seeds/corn'
  )

  const REPLACEMENTS = [
    ['culturaldelights:corn_cob', 'extradelight:corn_on_cob'],
    ['kaleidoscope_cookery:tomato', 'farmersdelight:tomato'],
    ['kaleidoscope_cookery:tomato_seed', 'farmersdelight:tomato_seeds'],

    ['kaleidoscope_cookery:rice', 'farmersdelight:rice'],
    ['kaleidoscope_cookery:rice_panicle', 'farmersdelight:rice_panicle'],

    ['extradelight:cucumber', 'culturaldelights:cucumber'],
    ['extradelight:chili', 'kaleidoscope_cookery:red_chili'],

    ['fruitsdelight:blueberry', 'biomeswevegone:blueberries'],
    ['fruitsdelight:lemon', 'extradelight:lemon'],

    ['extradelight:orange', 'fruitsdelight:orange']
  ]

  REPLACEMENTS.forEach(pair => {
    event.replaceInput({}, pair[0], pair[1])
  })

  // 폐기한 중복 종자의 제작법 제거
  event.remove({
    output: 'kaleidoscope_cookery:tomato_seed'
  })

  event.remove({
    id: 'fruitsdelight:lemon_seeds'
  })

  event.remove({
    id: 'extradelight:chili_seeds'
  })

  // 재료를 생산하는 기존 조합 및 가공 출력도 통합
  const OUTPUTS = [
    ['kaleidoscope_cookery:rice', 'farmersdelight:rice'],
    ['kaleidoscope_cookery:rice_panicle', 'farmersdelight:rice_panicle'],

    ['extradelight:chili', 'kaleidoscope_cookery:red_chili'],

    ['fruitsdelight:lemon', 'extradelight:lemon'],
    ['fruitsdelight:blueberry', 'biomeswevegone:blueberries'],

    ['extradelight:orange', 'fruitsdelight:orange'],

    // ED 커피 체리 상자 해체 등을 FR 열매로 통합
    ['extradelight:coffee_cherries', 'farmersrespite:coffee_berries']
  ]

  OUTPUTS.forEach(pair => {
    event.replaceOutput({}, pair[0], pair[1])
  })

})

ServerEvents.tags('item', event => {

  // ==========================================
  // ED 대표 옥수수 태그 통합
  // ==========================================

  event.remove('c:crops/corn', 'culturaldelights:corn_cob')
  event.add('c:crops/corn', 'extradelight:corn_on_cob')

  event.remove('c:seeds/corn', 'culturaldelights:corn_kernels')
  event.add('c:seeds/corn', 'extradelight:corn_seeds')

  // ED 칠리 가공
  event.add('c:crops/chili', 'kaleidoscope_cookery:red_chili')
  event.add('c:crops/chili', 'kaleidoscope_cookery:green_chili')
  event.remove('c:crops/chili', 'extradelight:chili')

  // ==========================================
  // ED 대표 레몬 및 민트 태그 통합
  // ==========================================

  const LEMON_TAGS = [
    'c:foods/fruits/lemon',
    'c:fruits/lemon',
    'c:crops/lemon',
    'c:foods/fruit'
  ]

  LEMON_TAGS.forEach(tag => {

    event.remove(
      tag,
      'culturaldelights:lemon'
    )

    event.remove(
      tag,
      'fruitsdelight:lemon'
    )

    event.add(
      tag,
      'extradelight:lemon'
    )

  })

  // 레몬 저장 상자
  event.remove(
    'c:storage_blocks/lemon',
    'culturaldelights:lemon_crate'
  )

  event.add(
    'c:storage_blocks/lemon',
    'extradelight:lemon_crate_item'
  )

  // 민트 식재료
  event.remove(
    'c:mint',
    'culturaldelights:mint'
  )

  event.add(
    'c:mint',
    'extradelight:mint'
  )

  // CD 레몬 묘목 제거
  event.remove(
    'minecraft:saplings',
    'culturaldelights:lemon_sapling'
  )

  // FDL 블루베리 가공
  event.add('c:foods/fruits/blueberry', 'biomeswevegone:blueberries')
  event.remove('c:foods/fruits/blueberry', 'fruitsdelight:blueberry')

  // ED 오렌지 착즙기/도마/오렌지 상자
  event.add('c:crops/orange', 'fruitsdelight:orange')
  event.remove('c:crops/orange', 'extradelight:orange')

  // FR 커피 열매 -> ED 건조대
  event.add('c:crops/coffee', 'farmersrespite:coffee_berries')
  event.remove('c:crops/coffee', 'extradelight:coffee_cherries')

  // FR 식재 종자는 로스팅 완료 원두나 생두가 아니다.
  event.remove('c:crops/coffee/green', 'farmersrespite:coffee_beans')
  event.remove('c:crops/coffee/cooked', 'farmersrespite:coffee_beans')
})

// 중복 원재료 및 묘목의 레시피 뷰어 표시만 숨김.
// 아이템 등록 자체를 삭제하거나 기존 월드를 변환하지 않는다.
RecipeViewerEvents.removeEntries('item', event => {
  const RETIRED = [

    // CD 중복 민트
    'culturaldelights:mint',

    // CD 중복 레몬 및 재배 블록
    'culturaldelights:lemon',
    'culturaldelights:lemon_crate',
    'culturaldelights:lemon_sapling',
    'culturaldelights:lemon_leaves',
    'culturaldelights:fruiting_lemon_leaves',

    // CD 중복 옥수수
    'culturaldelights:corn_kernels',
    'culturaldelights:corn_cob',
    'culturaldelights:corn_cob_crate',
    'culturaldelights:wild_corn',

    'kaleidoscope_cookery:tomato',
    'kaleidoscope_cookery:tomato_seed',

    'kaleidoscope_cookery:rice',
    'kaleidoscope_cookery:rice_panicle',
    'kaleidoscope_cookery:wild_rice',

    'extradelight:chili',
    'extradelight:chili_seeds',

    'fruitsdelight:lemon',
    'fruitsdelight:lemon_seeds',
    'fruitsdelight:lemon_tree',

    'fruitsdelight:blueberry',

    'extradelight:orange',
    'extradelight:orange_sapling',

    'extradelight:apple_sapling',
    'biomeswevegone:orchard_sapling',

    'extradelight:coffee_cherries'
  ]

  RETIRED.forEach(id => event.remove(id))
})

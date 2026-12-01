/**
 * Mago - Cooking Station Gating
 * Minecraft 1.21.1 / NeoForge / KubeJS
 *
 * 전문 조리설비 사용 권한 관리
 *
 * 제작, 설치, 철거, 거래는 제한하지 않는다.
 * 전문 조리설비의 직접 사용만 제한한다.
 */

(function () {

  const $Component = Java.loadClass(
    'net.minecraft.network.chat.Component'
  )

  const $FakePlayer = Java.loadClass(
    'net.neoforged.neoforge.common.util.FakePlayer'
  )

  // ==========================================
  // 직업 권한 태그
  // ==========================================

  const CHEF = 'ps_cook_recipe_unlock'

  const BARISTA = 'ps_barista_station_access'

  const BREWER = 'ps_brewer_station_access'

  // ==========================================
  // 전문 조리설비 분류
  // ==========================================

  const CHEF_STATIONS = [

    // Farmer's Delight
    'farmersdelight:cooking_pot',
    'farmersdelight:skillet',

    // Kaleidoscope Cookery
    'kaleidoscope_cookery:pot',
    'kaleidoscope_cookery:stockpot',
    'kaleidoscope_cookery:steamer',
    'kaleidoscope_cookery:millstone',
    'kaleidoscope_cookery:shawarma_spit',

    // Extra Delight
    'extradelight:oven',
    'extradelight:dough_shaping',

    // Cultural Delights
    'culturaldelights:oven',

    // Twilight Delight
    'twilightdelight:fiery_cooking_pot'

  ]

  // 요리사 및 바리스타 공용 전문 설비
  const CHEF_BARISTA_STATIONS = [

    'extradelight:drying_rack',
    'extradelight:mixing_bowl',
    'extradelight:chiller',
    'extradelight:melting_pot'

  ]

  // 요리사 및 양조사 공용 전문 설비
  const CHEF_BREWER_STATIONS = [

    'extradelight:vat',
    'culturaldelights:vat'

  ]

  // ==========================================
  // 직업 권한 확인
  // ==========================================

  function hasPermission(player, allowedTags) {

    if (player == null) {
      return false
    }

    // FakePlayer의 직접 상호작용 차단
    if (player instanceof $FakePlayer) {
      return false
    }

    for (var i = 0; i < allowedTags.length; i++) {

      if (player.getTags().contains(allowedTags[i])) {
        return true
      }

    }

    return false
  }

  // ==========================================
  // 사용 제한 메시지
  // ==========================================

  function denyAccess(event, professionName) {

    const player = event.player

    if (player != null) {

      player.displayClientMessage(

        $Component.literal(
          '이 조리설비는 ' +
          professionName +
          '의 전문 설비입니다.'
        ),

        true

      )

    }

    event.cancel()
  }

  // ==========================================
  // 블록 상호작용 제한 등록
  // ==========================================

  function registerStationGate(
    blocks,
    allowedTags,
    professionName
  ) {

    blocks.forEach(blockId => {

      BlockEvents.rightClicked(blockId, event => {

        if (hasPermission(event.player, allowedTags)) {
          return
        }

        denyAccess(event, professionName)

      })

    })

  }

  // ==========================================
  // 요리사 전용 설비
  // ==========================================

  registerStationGate(

    CHEF_STATIONS,

    [CHEF],

    '요리사'

  )

  // ==========================================
  // 요리사 / 바리스타
  // ==========================================

  registerStationGate(

    CHEF_BARISTA_STATIONS,

    [CHEF, BARISTA],

    '요리사 또는 바리스타'

  )

  // ==========================================
  // 요리사 / 양조사
  // ==========================================

  registerStationGate(

    CHEF_BREWER_STATIONS,

    [CHEF, BREWER],

    '요리사 또는 양조사'

  )

  // ==========================================
  // 손에 든 Skillet 사용 제한
  // ==========================================
  //
  // 설치형 Skillet은 BlockEvents에서 처리.
  // 손에 든 상태의 우클릭 조리는 별도로 제한.
  // 일반 좌클릭 공격은 제한하지 않는다.
  // ==========================================

  ItemEvents.rightClicked(
    'farmersdelight:skillet',
    event => {

      if (hasPermission(event.player, [CHEF])) {
        return
      }

      denyAccess(event, '요리사')

    }
  )

})()
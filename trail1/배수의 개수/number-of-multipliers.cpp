#include <bits/stdc++.h>
using namespace std;

int main() {
    int i = 10;
    int cnt3 = 0;
    int cnt5 = 0;
    while(i--){
        int n;
        cin >> n;
        if(n % 3 == 0) cnt3++;
        if(n % 5 == 0) cnt5++;
    }
    cout << cnt3 << " " << cnt5;
    return 0;
}